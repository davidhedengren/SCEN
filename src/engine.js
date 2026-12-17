/* ===== Scen-motorn =====
   Samma kod körs i appen och i exporterade presentationer.
   Scen.player(el, deck, {mode, images, start, onChange, onExit, speaker})
   Scen.thumb(slide, deck, images)   Scen.renderSlide(slide, i, deck, img)   Scen.standalone(deck) */
(function (G) {
'use strict';
const EASE = 'cubic-bezier(.16,1,.3,1)';
const reduced = () => !!(G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches);
const ACCENTS = {
  blue: ['#2F5BF5', '#809EFF', 'Blå'], green: ['#0A7F58', '#4CD4A0', 'Grön'], orange: ['#C2410C', '#FF9A5C', 'Orange'],
  teal: ['#0B7A83', '#46D6DE', 'Turkos'], purple: ['#6B3FDF', '#B59BFF', 'Lila'], red: ['#C1263D', '#FF7A8C', 'Röd'], graphite: ['#27344F', '#C8D2E6', 'Grafit']
};
const LAYOUTS = {tidsresa:"Tidsresa",etapper:"Etapper",vagval:"Vägval",lager:"Lager",resonemang:"Resonemang",helhet:"Helhet",
  skiften: 'Skiften', prisma: 'Prisma', verkningar: 'Verkningar', belagg: 'Belägg', sammanflode: 'Sammanflöde',
  lameller: 'Lameller', register: 'Register', samband: 'Samband', marginal: 'Marginal', sats: 'Sats', formel: 'Formel', kretslopp: 'Kretslopp', mobil: 'Mobil', klipp: 'Klipp',
  title: 'Titel', section: 'Avsnitt', statement: 'Påstående', bullets: 'Punktlista', split: 'Text och bild',
  image: 'Helbild', bildregi: 'Bildregi', terminal: 'Terminal', kodforklaring: 'Kodförklaring', typografisk: 'Typografiskt statement', texttempo: 'Typografiskt tempo', cards: 'Kort', compare: 'Jämförelse', table: 'Tabell', number: 'Stort tal', timeline: 'Tidslinje',
  question: 'Fråga och svar', poll: 'Omröstning', reflect: 'Reflektion', define: 'Definition', chat: 'AI-samtal', duo: 'Två tal',
  quote: 'Citat', omslag: 'Omslag', karta: 'Karta', triad: 'Triad', motsats: 'Motsats', bildkant: 'Bildkant', 'båge': 'Båge', omlopp: 'Omlopp', gradskiva: 'Gradskiva', bro: 'Bro', spegel: 'Spegel', ordpar: 'Ordpar', spektrum: 'Spektrum', livslopp: 'Livslopp', lexikon: 'Lexikon', rad: 'Rad', rutor: 'Rutor', remsor: 'Remsor', provning: 'Prövning', sammaform: 'Samma form', mosaik: 'Mosaik', karna: 'Kärna', graf: 'Graf', trad: 'Träd', flode: 'Flöde', urval: 'Urval', forgrening: 'Förgrening', kodskrivning: 'Kodskrivning', inzoomning: 'Inzoomning', fyrfalt: 'Fyrfält', vagskal: 'Vågskål', sokning: 'Sökning', rutnat: 'Rutnät', ko: 'Kö', ringar: 'Ringar', lins: 'Lins', 'mätare': 'Mätare', 'ridå': 'Ridå', 'strålkastare': 'Strålkastare', fokus: 'Fokus', ordbild: 'Ordbild', 'bildfält': 'Bildfält', delning: 'Delning', ljustal: 'Ljustal', tom: 'Fri yta', egen: 'Egen mall'
};
const THEMES = {
  signal: { name: 'Signal', desc: 'Djup midnattsblå, elektrisk cyan och violett. Fylliga färgfält och tydlig typografi.', look: 'dark', v: { bg: '#080E25', surface: '#152444', ink: '#F0F6FF', muted: '#A5B6D4', line: '#2B4065', accent: '#5FE7ED', 'accent-2': '#9C87FF', hl: 'rgba(95,231,237,.22)' }, fd: '"Familjen Grotesk",system-ui,sans-serif', fb: '"Hanken Grotesk",system-ui,sans-serif', hw: 700, ht: '-.035em', r: '24px', ta: 'words', fonts: ['Familjen+Grotesk:wght@400;500;600;700', 'Hanken+Grotesk:wght@400;500;600'] },
  djup: { name: 'Djup', desc: 'Mörkt och djupt med mjukt ljus i ytan, korallglöd och kall turkos. Familjen Grotesk och Hanken Grotesk. Inga ramar, stora ytor och tung typografi.', look: 'dark', v: { bg: '#0B0C10', surface: '#16181F', ink: '#F5F3EF', muted: '#A3A5AE', line: '#23262E', accent: '#FF9466', 'accent-2': '#5FDCC4', hl: 'rgba(255,148,102,.30)' }, fd: '"Familjen Grotesk",system-ui,sans-serif', fb: '"Hanken Grotesk",system-ui,sans-serif', hw: 700, ht: '-.045em', r: '28px', ta: 'words', glow: true, fonts: ['Familjen+Grotesk:wght@400;500;600;700', 'Hanken+Grotesk:wght@400;500;600'] },
  gymmet: { name: 'Kunskapsgymmet', desc: 'Ljusblått och vitt med Instrument Sans. Titelbildens bild visas som en logotyp.', look: 'light', v: { bg: '#E7EEF9', surface: '#FCFDFF', ink: '#0E141C', muted: '#4A5766', line: '#C9D8EB', accent: '#1A66C2', 'accent-2': '#145BAF', hl: 'rgba(26,102,194,.16)' }, fd: '"Instrument Sans",system-ui,sans-serif', fb: '"Instrument Sans",system-ui,sans-serif', hw: 700, ht: '-.035em', r: '16px', ta: 'fade', fonts: ['Instrument+Sans:wght@400;500;600;700'] },
  labbet: { name: 'Uppgiftslabbet', desc: 'Vitt och tegelrött med Instrument Sans. Titelbildens bild visas som en logotyp.', look: 'light', v: { bg: '#FFF2EE', surface: '#FFFEFD', ink: '#10273D', muted: '#564C49', line: '#E9D1CA', accent: '#B43123', 'accent-2': '#962218', hl: 'rgba(180,49,35,.16)' }, fd: '"Instrument Sans",system-ui,sans-serif', fb: '"Instrument Sans",system-ui,sans-serif', hw: 700, ht: '-.035em', r: '16px', ta: 'fade', fonts: ['Instrument+Sans:wght@400;500;600;700'] },
  scen: { name: 'Scen', desc: 'Systemets typsnitt. Följer ljust och mörkt läge, välj färg själv.' },
  bana: { name: 'Bana', desc: 'Ljust stengrått, grafit och signalorange. Syne och Figtree, med ett fint korn i ytan. Gjort för banmallarna.', look: 'light', v: { bg: '#ECEDEA', surface: '#F7F7F4', ink: '#15171C', muted: '#5C6169', line: '#C8CAC4', accent: '#F2521D', 'accent-2': '#1D3FD1', hl: 'rgba(242,82,29,.16)' }, fd: '"Syne",system-ui,sans-serif', fb: '"Figtree",system-ui,sans-serif', fm: '"JetBrains Mono",ui-monospace,Menlo,monospace', hw: 700, ht: '-.035em', r: '26px', ta: 'mask', grain: true, fonts: ['Syne:wght@600;700;800', 'Figtree:wght@400;500;600', 'JetBrains+Mono:wght@400;500'] },
  nattbana: { name: 'Nattbana', desc: 'Banmallarna i mörker: nästan svart grafit, glödande orange och kobolt, med korn.', look: 'dark', v: { bg: '#0F1013', surface: '#17191E', ink: '#EDEDE8', muted: '#8F949C', line: '#2A2D34', accent: '#FF6B35', 'accent-2': '#7D95FF', hl: 'rgba(255,107,53,.2)' }, fd: '"Syne",system-ui,sans-serif', fb: '"Figtree",system-ui,sans-serif', fm: '"JetBrains Mono",ui-monospace,Menlo,monospace', hw: 700, ht: '-.035em', r: '26px', ta: 'mask', grain: true, fonts: ['Syne:wght@600;700;800', 'Figtree:wght@400;500;600', 'JetBrains+Mono:wght@400;500'] },
  atlas: { name: 'Atlas', desc: 'Redaktionellt och mörkt. Kursiv serif, mono-etiketter och bärnsten. Rubriker glider fram ur en mask.', look: 'dark', v: { bg: '#0A0E13', surface: '#121922', ink: '#EEF0EA', muted: '#8D97A5', line: '#232D39', accent: '#F2A541', 'accent-2': '#5CC8D0', hl: 'rgba(242,165,65,.22)' }, fd: '"Instrument Serif",Georgia,serif', fb: '"IBM Plex Sans",system-ui,sans-serif', fm: '"IBM Plex Mono",ui-monospace,Menlo,monospace', hw: 400, ht: '-.012em', hs: 'italic', r: '14px', ta: 'mask', fonts: ['Instrument+Serif:ital@0;1', 'IBM+Plex+Sans:wght@400;500;600', 'IBM+Plex+Mono:wght@400;500'] },
  reportage: { name: 'Reportage', desc: 'Berättande och filmiskt: mörkt, varmvit text och en korallröd accent. Smala versalrubriker i Barlow Condensed, kursiv Source Serif för ingresser och citat, etiketter i DM Mono och filmkorn. Gjort för miljöbilder.', look: 'dark', v: { bg: '#0A0B0D', surface: '#17191D', ink: '#F4F1EB', muted: '#9C9A94', line: '#2B2C31', accent: '#FF6B4A', 'accent-2': '#7FD1C7', hl: 'rgba(255,107,74,.22)' }, fd: '"Barlow Condensed",system-ui,sans-serif', fb: '"Barlow",system-ui,sans-serif', fm: '"DM Mono",ui-monospace,Menlo,monospace', hw: 700, ht: '-.005em', hc: 'uppercase', r: '14px', ta: 'mask', grain: true, fonts: ['Barlow+Condensed:wght@500;600;700;800', 'Barlow:wght@400;500;600', 'Source+Serif+4:ital,opsz,wght@1,8..60,400;1,8..60,500', 'DM+Mono:wght@400;500'] },
  natt: { name: 'Natt', desc: 'Mörk och futuristisk med turkos. Sora och IBM Plex Sans.', look: 'dark', v: { bg: '#070D17', surface: '#0F1A2B', ink: '#E6F1F5', muted: '#8BA3B4', line: '#1D3045', accent: '#3DD6D0', 'accent-2': '#FFB547', hl: 'rgba(61,214,208,.26)' }, fd: '"Sora",system-ui,sans-serif', fb: '"IBM Plex Sans",system-ui,sans-serif', hw: 600, ht: '-.035em', r: '24px', ta: 'blur', fonts: ['Sora:wght@400;600;700', 'IBM+Plex+Sans:wght@400;500;600'] },
  tidskrift: { name: 'Tidskrift', desc: 'Som ett fint magasin. Serif, varmt mörkt och guld.', look: 'dark', v: { bg: '#14120E', surface: '#1D1A14', ink: '#F2EDE0', muted: '#A39A84', line: '#2F2A20', accent: '#D4A24C', 'accent-2': '#E07A5F', hl: 'rgba(212,162,76,.28)' }, fd: '"Instrument Serif",Georgia,serif', fb: '"Source Sans 3",system-ui,sans-serif', hw: 400, ht: '-.015em', r: '6px', ta: 'fade', orn: 'line', fonts: ['Instrument+Serif:ital@0;1', 'Source+Sans+3:wght@400;600'] },
  kritvit: { name: 'Kritvit', desc: 'Vitt, svart och en röd accent. Tät, fet grotesk.', look: 'light', v: { bg: '#FFFFFF', surface: '#F2F2F0', ink: '#0A0A0A', muted: '#595959', line: '#D9D9D6', accent: '#D7001F', 'accent-2': '#0A0A0A', hl: 'rgba(215,0,31,.16)' }, fd: '"Archivo",system-ui,sans-serif', fb: '"Archivo",system-ui,sans-serif', hw: 800, ht: '-.045em', r: '0px', ta: 'rise', orn: 'square', fonts: ['Archivo:wdth,wght@62..125,400..900'] },
  klassrum: { name: 'Klassrum', desc: 'Ljust och lättläst med Lexend. Varm orange accent.', look: 'light', v: { bg: '#F3F6FA', surface: '#FFFFFF', ink: '#14213D', muted: '#56637F', line: '#D5DEEA', accent: '#D9481C', 'accent-2': '#2F5BF5', hl: 'rgba(217,72,28,.2)' }, fd: '"Lexend",system-ui,sans-serif', fb: '"Lexend",system-ui,sans-serif', hw: 600, ht: '-.03em', r: '22px', ta: 'rise', fonts: ['Lexend:wght@400;500;600'] },
  solnedgang: { name: 'Solnedgång', desc: 'Varmt och berättande. Playfair Display och Manrope.', look: 'dark', v: { bg: '#1A0A14', surface: '#271522', ink: '#F6E9DD', muted: '#B39C97', line: '#3B2432', accent: '#FF7A6B', 'accent-2': '#F9C74F', hl: 'rgba(255,122,107,.3)' }, fd: '"Playfair Display",Georgia,serif', fb: '"Manrope",system-ui,sans-serif', hw: 700, ht: '-.02em', r: '20px', ta: 'fade', fonts: ['Playfair+Display:wght@600;700', 'Manrope:wght@400;600'] },
  skog: { name: 'Skog', desc: 'Mörkgrönt och mossa. Fraunces och Nunito Sans.', look: 'dark', v: { bg: '#0E1A14', surface: '#16261E', ink: '#ECF2E8', muted: '#9DB0A2', line: '#243A2E', accent: '#9BD17A', 'accent-2': '#E9C46A', hl: 'rgba(155,209,122,.26)' }, fd: '"Fraunces",Georgia,serif', fb: '"Nunito Sans",system-ui,sans-serif', hw: 600, ht: '-.02em', r: '18px', ta: 'words', fonts: ['Fraunces:opsz,wght@9..144,500;9..144,650', 'Nunito+Sans:wght@400;600'] },
  retro: { name: 'Retro', desc: 'Retrofuturism. Neongult och magenta på djuplila.', look: 'dark', v: { bg: '#120B24', surface: '#1D1338', ink: '#F3EEFF', muted: '#A99CCD', line: '#33265A', accent: '#F7E018', 'accent-2': '#FF4FB8', hl: 'rgba(255,79,184,.32)' }, fd: '"Bricolage Grotesque",system-ui,sans-serif', fb: '"DM Sans",system-ui,sans-serif', hw: 800, ht: '-.03em', r: '4px', ta: 'type', orn: 'square', fonts: ['Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800', 'DM+Sans:wght@400;500;700'] }
};
function themeOf(deck) { return THEMES[deck && deck.theme && deck.theme.id] || THEMES.scen; }
function fontUrl(ids) {
  const fam = [];
  (ids || Object.keys(THEMES)).forEach(id => { const t = THEMES[id]; if (t && t.fonts) t.fonts.forEach(f => { if (!fam.includes(f)) fam.push(f); }); });
  return fam.length ? 'https://fonts.googleapis.com/css2?' + fam.map(f => 'family=' + f).join('&') + '&display=swap' : '';
}
const TRANSITIONS = { auto: 'Automatisk', djup: 'Djup', arc: 'Båge', fade: 'Tona', slide: 'Glid', push: 'Skjut', rise: 'Stig', zoom: 'Zooma', wipe: 'Svep', morph: 'Morph', none: 'Ingen' };
const FOCUS_STYLES = { none: 'Ingen', soft: 'Mjuk', spotlight: 'Spotlight', line: 'Accentlinje', frame: 'Inramning' };
const BACKGROUNDS = { none: 'Ingen', fokusljus: 'Fokusljus', ljus: 'Ljus', orbits: 'Banor', field: 'Vektorfält', nodes: 'Nätverk', waves: 'Vågor' };
const TITLE_ANIMS = { auto: 'Automatisk', mask: 'Mask', words: 'Ord för ord', blur: 'Skärpa', rise: 'Stig', fade: 'Tona', type: 'Skrivmaskin', wipe: 'Svep', drop: 'Fall', none: 'Ingen' };
const BODY_ANIMS = { auto: 'Automatisk', mask: 'Mask', rise: 'Stig', fade: 'Tona', left: 'Från vänster', right: 'Från höger', zoom: 'Zooma', pop: 'Studsa', blur: 'Skärpa', wipe: 'Svep', type: 'Skrivmaskin', none: 'Ingen' };

/* ---------- text ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function fmt(s) {
  let h = esc(s).replace(/\/(?=\S)/g, '/\u200b');
  h = h.replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
  h = h.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
  h = h.replace(/\^(-?\d+)/g, '<sup>$1</sup>');
  return h.replace(/\n/g, '<br>');
}
function plain(s) { return String(s == null ? '' : s).replace(/\*\*/g, '').replace(/[\^_]\{([^}]*)\}/g, '$1').trim(); }
function hash(s) { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) | 0; return (h >>> 0).toString(36); }
function lines(a) { return (Array.isArray(a) ? a : String(a || '').split('\n')).map(x => String(x)).filter(x => x.trim() !== ''); }
function numericTuple(value, fallback, length) {
  const src = Array.isArray(value) ? value : String(value || '').trim().split(/[\s,]+/);
  const out = src.map(Number).filter(Number.isFinite).slice(0, length);
  return out.length === length ? out : fallback.slice();
}
function normalizeImageDirection(sl) {
  sl = sl || {};
  const raw = sl.imageDirection || {};
  const modeMap = { cinematic: 'hero', hero: 'hero', detalj: 'detail', detail: 'detail', vandring: 'guided', guided: 'guided', spotlight: 'spotlight', annotation: 'spotlight', reveal: 'reveal', mask: 'reveal', levande: 'live', live: 'live' };
  const dirMap = { höger: 'right', hoger: 'right', right: 'right', vänster: 'left', vanster: 'left', left: 'left', upp: 'up', up: 'up', ned: 'down', down: 'down', stilla: 'none', none: 'none' };
  const speedMap = { långsam: 'slow', langsamt: 'slow', slow: 'slow', normal: 'medium', medium: 'medium', snabb: 'fast', fast: 'fast' };
  const mode = modeMap[String(raw.mode || (sl.video ? 'live' : 'hero')).toLowerCase()] || 'hero';
  const focus = numericTuple(raw.focus, [50, 50], 2);
  const start = numericTuple(raw.start, [50, 50, 1], 3);
  const end = numericTuple(raw.end, [focus[0], focus[1], mode === 'hero' ? 1.08 : 1], 3);
  const safe = numericTuple(raw.safe, [6, 10, 40, 78], 4);
  const shade = numericTuple(raw.shade, safe.concat(.52), 5);
  const details = lines(raw.details || sl.items).map((line, index) => {
    const p = line.split('|').map(x => x.trim());
    const x = Number(p[2]), y = Number(p[3]), w = Number(p[4]), h = Number(p[5]);
    return { id: p[0] || `detail-${index + 1}`, label: p[1] || `Detalj ${index + 1}`, x: Number.isFinite(x) ? x : 50, y: Number.isFinite(y) ? y : 50, w: Number.isFinite(w) ? w : 16, h: Number.isFinite(h) ? h : 20, note: p.slice(6).join(' | ') };
  });
  return { mode, startFocus: raw.startFocus === true, copy: ['compact','chapter','none'].includes(raw.copy) ? raw.copy : 'normal', maxZoom: raw.maxZoom != null && raw.maxZoom !== '' && Number.isFinite(Number(raw.maxZoom)) ? Math.max(1,Math.min(3,Number(raw.maxZoom))) : 2.2, restore: raw.restore !== false && !['nej','false','none'].includes(String(raw.restore).toLowerCase()), crop: raw.crop === 'contain' ? 'contain' : 'cover', focus, start, end, safe, shade, direction: dirMap[String(raw.direction || 'none').toLowerCase()] || 'none', speed: speedMap[String(raw.speed || 'slow').toLowerCase()] || 'slow', details };
}
function imageBrief(sl, defaults) {
  if (!sl || (!sl.image && !sl.imageDirection && !sl.imageBrief)) return null;
  const d = normalizeImageDirection(sl), b = sl.imageBrief || {}, base = defaults || {};
  return { imageId: b.id || base.imageId || '', filename: b.filename || (String(sl.image || '').startsWith('img:') ? String(sl.image).slice(4) : '') || base.filename || '', scene: b.scene || base.scene || '', purpose: b.purpose || base.purpose || '', subject: b.subject || base.subject || '', composition: b.composition || base.composition || '', subjectPlacement: b.placement || base.subjectPlacement || '', negativeSafeArea: d.safe.slice(), aspectRatio: b.aspectRatio || base.aspectRatio || '16:9', focusPoint: d.focus.slice(), plannedCrop: d.crop, plannedMotion: { start: d.start.slice(), end: d.end.slice(), direction: d.direction, speed: d.speed }, detailAreas: d.details.map(x => ({ ...x })), avoid: b.avoid || base.avoid || '', prompt: b.prompt || base.prompt || '' };
}
function normalizeTextDirection(sl) {
  sl = sl || {};
  const mode = sl.layout === 'kodforklaring' ? 'code' : sl.layout === 'typografisk' ? 'statement' : sl.layout === 'texttempo' ? 'pacing' : 'terminal';
  const roleMap = {
    prompt: 'prompt', kommando: 'command', command: 'command', output: 'output', utdata: 'output',
    fel: 'error', error: 'error', klar: 'success', success: 'success', fokus: 'focus', focus: 'focus', aktiv: 'focus', active: 'focus',
    annotation: 'annotation', annotering: 'annotation',
    statement: 'statement', 'påstående': 'statement', pastående: 'statement', 'fråga': 'question', fraga: 'question', question: 'question',
    svar: 'answer', answer: 'answer', kontrast: 'contrast', contrast: 'contrast', precision: 'precision', precisering: 'precision',
    replacement: 'replacement', replace: 'replacement', 'ersättning': 'replacement', ersattning: 'replacement',
    reveal: 'reveal', 'avslöjande': 'reveal', avslojande: 'reveal', buildup: 'buildup', 'uppbyggnad': 'buildup',
    conclusion: 'conclusion', slutsats: 'conclusion', paus: 'pause', pause: 'pause'
  };
  const items = lines(sl.items).map((line, index) => {
    const p = line.split('|').map(x => x.trim());
    if (mode === 'code') {
      const n = parseInt(p[0], 10);
      return { id: `code-${index + 1}`, line: Number.isFinite(n) && n > 0 ? n : index + 1, token: p[1] || '', annotation: p[2] || '', result: p.slice(3).join(' | ') };
    }
    const rawRole = String(p[0] || (mode === 'terminal' ? 'output' : 'statement')).toLowerCase();
    const role = roleMap[rawRole] || (mode === 'terminal' ? 'output' : 'statement');
    const animation = mode === 'terminal' && role === 'command' ? 'type' : mode === 'terminal' && role !== 'prompt' ? 'fade' : 'none';
    return { id: `${mode}-${index + 1}`, role, content: p[1] || '', annotation: p.slice(2).join(' | '), animation };
  });
  return { mode, items };
}

/* ---------- graf och träd ----------
   Två strukturmallar med samma dramaturgi: hela strukturen syns från början,
   varje fokusrad lyfter fram noder, kanter eller en väg, resten ligger kvar nedtonat.
   Rader i listan: "fokus: mål | rubrik | text". Geometrin ändras aldrig mellan klick. */
const GT_MAX_FOCUS = 12;
const GT_PIC = /\.(png|jpe?g|gif|webp|avif|svg)(\?\S*)?$/i;
function gtFocusLines(items) {
  const out = [];
  lines(items).forEach(raw => {
    const m = String(raw).replace(/^(- )+/, '').match(/^fokus\s*:\s*(.*)$/i);
    if (!m || out.length >= GT_MAX_FOCUS) return;
    const p = m[1].split('|').map(x => x.trim());
    /* Ett sista fält som är en bildfil blir fallets bild, t.ex. ett exempel som går genom ett beslutsträd. */
    const pic = p.length > 2 && GT_PIC.test(p[p.length - 1]) ? p.pop() : '';
    out.push({ target: p[0] || '', head: p[1] || '', text: p.slice(2).join(' | '), img: pic });
  });
  return out;
}
const gtKey = s => plain(s).toLowerCase().replace(/\s+/g, ' ').trim();
function gtIn(set) { return ` data-dramaturgy-in="${set ? [...set].join(' ') : ''}"`; }
/* ---------- flöde och urval ---------- */
/* Flöde: "bana: namn" startar en bana (högst två), övriga rader är steg "namn | text" (högst fem per bana).
   Ett steg som heter "?" visas som en stängd låda. */
function parseFlode(items) {
  const lanes = [];
  let cur = null;
  lines(items).forEach(raw => {
    const t = String(raw).replace(/^(- )+/, '').trim();
    const m = t.match(/^bana\s*:\s*(.*)$/i);
    if (m) { cur = lanes.length < 2 ? { name: m[1].trim(), steps: [] } : null; if (cur) lanes.push(cur); return; }
    if (!cur) { if (lanes.length) return; cur = { name: '', steps: [] }; lanes.push(cur); }
    if (cur.steps.length >= 5) return;
    const p = t.split('|').map(x => x.trim());
    cur.steps.push({ name: p[0] || '', text: p.slice(1).join(' | ') });
  });
  return lanes.filter(l => l.steps.length);
}
/* Urval: rader "grupp | andel i helheten | andel i urvalet" (högst fyra grupper). */
function parseUrval(items) {
  const num = v => { const x = parseFloat(String(v || '').replace(',', '.').replace('%', '')); return Number.isFinite(x) && x >= 0 ? x : 0; };
  return lines(items).map(raw => { const p = String(raw).replace(/^(- )+/, '').split('|').map(x => x.trim()); return { name: p[0] || '', pop: num(p[1]), sam: num(p[2]) }; })
    .filter(g => g.name).slice(0, 4);
}
/* Förgrening: rader "namn | tid | ur | text". Tiden kan vara ett år (1054) eller ett sekel (1500-talet).
   En rad utan "ur" är stammen. En gren som delas i två eller fler vid samma tid slutar där. */
function parseForgrening(items) {
  const nodes = lines(items).map(raw => {
    const p = String(raw).replace(/^(- )+/, '').split('|').map(x => x.trim());
    const m = (p[1] || '').match(/-?\d+/), n = m ? +m[0] : NaN, span = /-?talet/i.test(p[1] || '') ? (n % 100 === 0 ? 50 : n % 10 === 0 ? 5 : 0) : 0;
    return { name: p[0] || '', tl: p[1] || '', t: n + span, parent: p[2] || '', text: p.slice(3).join(' | ') };
  }).filter(n => n.name).slice(0, 8);
  const key = s => plain(s).toLowerCase();
  const by = Object.fromEntries(nodes.map(n => [key(n.name), n]));
  nodes.forEach(n => { n.p = n.parent ? by[key(n.parent)] || null : null; n.kids = []; });
  nodes.forEach(n => { if (n.p) n.p.kids.push(n); });
  const known = nodes.map(n => n.t).filter(Number.isFinite);
  const t0 = known.length ? Math.min(...known) : 0;
  nodes.forEach(n => { if (!Number.isFinite(n.t)) n.t = n.p && Number.isFinite(n.p.t) ? n.p.t : t0; });
  return nodes;
}
function allocate(weights, total) {
  const sum = weights.reduce((a, b) => a + b, 0) || 1, raw = weights.map(v => v / sum * total), base = raw.map(Math.floor);
  let rest = total - base.reduce((a, b) => a + b, 0);
  raw.map((v, i) => [v - base[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rest > 0) { base[i]++; rest--; } });
  return base;
}
function gtAdd(map, id, j) { (map[id] = map[id] || new Set()).add(j); }
function gtPanel(intro, focus, end, extra, x, y, w, pics) {
  pics = pics || {};
  const notes = focus.map((f, j) => {
    if (f.ids && f.grp !== j) return '';
    const pic = pics[j], last = f.ids ? f.ids[f.ids.length - 1] : j;
    return `<div class="gt-note${pic ? ' gt-hascase' : ''}${f.ids ? ' gt-steps' : ''}" data-dramaturgy-in="${f.ids ? f.ids.join(' ') : j}"${pic ? ` style="--arr:${pic.arr}ms"` : ''}>` +
      (f.head ? `<p class="gt-head">${fmt(f.head)}</p>` : '') + (pic ? pic.html : '') +
      (f.text ? `<p class="gt-text"${f.ids ? ` data-dramaturgy-in="${last}"` : ''}>${fmt(f.text)}</p>` : '') + (extra[j] || '') + `</div>`;
  }).join('');
  return `<div class="gt-pan" style="left:${x}px;top:${y}px;width:${w}px">` +
    (intro ? `<div class="gt-note gt-intro"><p class="gt-text">${fmt(intro)}</p></div>` : '') + notes +
    (end ? `<div class="gt-note gt-end"><p class="gt-text">${fmt(end)}</p></div>` : '') + `</div>`;
}
function parseGraf(items) {
  const nodes = [], edges = [], byKey = {};
  const node = (name, x, y) => {
    const k = gtKey(name); if (!k) return null;
    if (!byKey[k]) { byKey[k] = { i: nodes.length, name: name.trim(), x: NaN, y: NaN }; nodes.push(byKey[k]); }
    const n = byKey[k]; if (Number.isFinite(x) && Number.isFinite(y)) { n.x = x; n.y = y; }
    return n;
  };
  lines(items).forEach(raw => {
    const line = String(raw).replace(/^(- )+/, '');
    let m = line.match(/^nod\s*:\s*(.*)$/i);
    if (m) { const p = m[1].split('|').map(x => x.trim()); const c = (p[1] || '').split(/[\s,]+/).map(Number); node(p[0], c[0], c[1]); return; }
    m = line.match(/^kant\s*:\s*(.*)$/i);
    if (m) {
      const p = m[1].split('|').map(x => x.trim());
      const e = p[0].match(/^(.+?)\s+(->|>|→|-|–|—)\s+(.+)$/); if (!e) return;
      const a = node(e[1]), b = node(e[3]); if (!a || !b || a === b) return;
      edges.push({ i: edges.length, a, b, dir: /^(->|>|→)$/.test(e[2]), w: p[1] || '' });
    }
  });
  const loose = nodes.filter(n => !Number.isFinite(n.x));
  loose.forEach((n, j) => { const a = -Math.PI / 2 + j * 2 * Math.PI / loose.length; n.x = 50 + 40 * Math.cos(a); n.y = 50 + 40 * Math.sin(a); });
  nodes.forEach(n => { n.x = Math.max(0, Math.min(100, n.x)); n.y = Math.max(0, Math.min(100, n.y)); });
  return { nodes, edges, byKey };
}
function parseTrad(items) {
  const roots = [], stack = [], all = [];
  lines(items).forEach(raw => {
    const s = String(raw), depth = (s.match(/^(- )+/) || [''])[0].length / 2, txt = s.slice(depth * 2).trim();
    if (/^fokus\s*:/i.test(txt) || !txt) return;
    let edge = '', label = txt;
    const m = depth > 0 && txt.match(/^([^:|]{1,28}?)\s*:\s+(.+)$/);
    if (m) { edge = m[1].trim(); label = m[2].trim(); }
    const n = { i: all.length, label, edge, kids: [], parent: null, depth: 0 };
    while (stack.length > depth) stack.pop();
    const par = stack[stack.length - 1];
    if (par) { n.parent = par; n.depth = par.depth + 1; par.kids.push(n); } else roots.push(n);
    stack.push(n); all.push(n);
  });
  let slot = 0;
  const place = n => { if (!n.kids.length) { n.slot = slot++; return; } n.kids.forEach(place); n.slot = (n.kids[0].slot + n.kids[n.kids.length - 1].slot) / 2; };
  roots.forEach(place);
  return { roots, all, leaves: slot, levels: all.reduce((m, n) => Math.max(m, n.depth + 1), 0) };
}

/* ---------- tidsresa ----------
   En tidslinje som byggs ut genom hela presentationen. Alla [tidsresa]-bilder delar samma linje: händelser
   och perioder samlas från hela manuset och placeras i tidsordning. Det som redan har visats lyser, den
   aktuella händelsen lyfts fram och det som kommer senare syns som mörka siluetter. Raderna i en bild:
     år | namn | text | punkt | punkt | ikon.svg | bild.jpg     en händelse (ett klick)
     år–år | namn | text | ...                                  en period, t.ex. en epok (ett klick)
     rubrik | text | punkt | ...                                ett kort utan tid; linjen står still (ett klick)
     spann: år–år | etikett                                     markerar ett spann under hela bilden
   Första bilden i ett fält används som ikon på linjen, en eventuell andra bild som stor bild i kortet. */
function trWhen(s) {
  const parts = String(s || '').split(/\s*[·,]\s*/).map(x => x.trim()).filter(Boolean);
  if (!parts.length) return null;
  const ranges = [];
  for (const q of parts) {
    const m = q.match(/^(?:ca\.?\s*)?(\d{4})(-tal)?(?:\s*[–—-]\s*(?:ca\.?\s*)?(\d{4})?)?$/i);
    if (!m) return null;
    const open = !m[3] && /[–—]\s*$|\d{4}\s*-\s*$/.test(q);
    ranges.push({ a: +m[1], b: m[3] ? +m[3] : (open ? Infinity : null) });
  }
  return { period: ranges.some(r => r.b !== null), ranges, label: String(s).trim(), year: ranges[0].a };
}
function trItems(items) {
  const steps = [], spans = [];
  lines(items).forEach(raw => {
    const t = String(raw).replace(/^(- )+/, '').trim();
    if (!t) return;
    const sm = t.match(/^spann\s*:\s*(.*)$/i);
    const p = (sm ? sm[1] : t).split('|').map(x => x.trim());
    const imgs = [];
    while (p.length > 1 && IMG_REF.test(p[p.length - 1])) imgs.unshift(p.pop());
    const w = trWhen(p[0]);
    if (sm) { if (w) spans.push({ when: w, name: p[1] || '' }); return; }
    if (w) {
      const o = { kind: w.period ? 'period' : 'event', when: w, name: p[1] || '', text: p[2] || '', pts: p.slice(3).filter(Boolean), icon: imgs[0] || '', pic: imgs[1] || imgs[0] || '' };
      o.key = (w.period ? 'p:' : 'e:') + gtKey(o.name) + '@' + w.year;
      steps.push(o);
    } else steps.push({ kind: 'point', name: p[0] || '', text: p[1] || '', pts: p.slice(2).filter(Boolean), icon: '', pic: imgs[imgs.length - 1] || '' });
  });
  return { steps, spans };
}
const TR_X0 = 190, TR_X1 = 1640;
function trDeck(deck) {
  const all = (deck && deck.slides) || [];
  const evs = new Map(), pers = new Map(), per = [];
  all.forEach((s, si) => {
    if (!s || s.layout !== 'tidsresa') { per.push(null); return; }
    const r = trItems(s.items); per.push(r);
    r.steps.forEach((o, j) => {
      if (o.kind === 'point') return;
      const m = o.kind === 'event' ? evs : pers;
      if (!m.has(o.key)) m.set(o.key, Object.assign({}, o, { si, j }));
      else { const e = m.get(o.key); if (!e.icon && o.icon) e.icon = o.icon; }
    });
  });
  const E = [...evs.values()].sort((a, b) => a.when.year - b.when.year || a.si - b.si || a.j - b.j);
  const n = E.length;
  E.forEach((e, k) => { e.k = k; e.x = n > 1 ? TR_X0 + k * (TR_X1 - TR_X0) / (n - 1) : (TR_X0 + TR_X1) / 2; });
  /* år till läge: mellan två händelser interpoleras läget linjärt */
  const yx = y => {
    if (!n) return (TR_X0 + TR_X1) / 2;
    if (y === Infinity) return TR_X1 + 40;
    if (y <= E[0].when.year) return Math.max(TR_X0 - 40, E[0].x - (E[0].when.year - y) * 6);
    if (y >= E[n - 1].when.year) return Math.min(TR_X1 + 40, E[n - 1].x + (y - E[n - 1].when.year) * 6);
    for (let k = 0; k < n - 1; k++) {
      const a = E[k], b = E[k + 1];
      if (y === a.when.year) return a.x;
      if (y > a.when.year && y < b.when.year) return a.x + (b.x - a.x) * (y - a.when.year) / (b.when.year - a.when.year);
    }
    return E[n - 1].x;
  };
  const P = [...pers.values()].sort((a, b) => a.when.year - b.when.year || a.si - b.si);
  const lanes = [];
  P.forEach(pp => {
    pp.segs = pp.when.ranges.map(r => [yx(r.a), yx(r.b == null ? r.a : r.b)]);
    let lane = 0;
    while (lanes[lane] && pp.segs.some(([a, b]) => lanes[lane].some(([c, d]) => a < d - 2 && c < b - 2))) lane++;
    (lanes[lane] = lanes[lane] || []).push(...pp.segs); pp.lane = lane;
  });
  return { E, P, yx, per };
}

/* ---------- Sökning, rutnät och kö: algoritmen räknas fram, varje klick är ett steg ----------
   Konventioner (samma som i undervisningen):
   BFS = FIFO-kö. DFS = stack: den nod som lades till sist utforskas först.
   Girig bäst först = lägst h. A* = lägst g + h. Vid lika värden: den senast tillagda.
   I rutnät väljs grannar i ordningen upp, vänster, höger, ned. */
function sokAlgo(v) {
  v = plain(v || '').toLowerCase();
  return /dfs|djup/.test(v) ? 'dfs' : /a\*|astar|a-stj/.test(v) ? 'astar' : /girig|greedy/.test(v) ? 'girig' : 'bfs';
}
const SOK_NAME = { bfs: 'Bredden först (BFS)', dfs: 'Djupet först (DFS)', girig: 'Girig bäst först', astar: 'A*' };
function sokSplit(items) {
  const cfg = {}, notes = {}, rows = [];
  lines(items).forEach(raw => {
    const s = String(raw), pre = (s.match(/^(- )+/) || [''])[0], depth = pre.length / 2, t = s.slice(pre.length).trim();
    const m = !depth && t.match(/^(?:(algoritmen|algoritm|mål|start|läge|takt|siffror|not|uppgift|kötyp|kö|in|berättelse)\s*:\s*(.*)|(ut))$/i);
    if (m) {
      const key = (m[1] || m[3]).toLowerCase(), v = (m[2] || '').trim();
      if (key === 'not') { const p = v.split('|'), n = parseInt(p[0], 10); if (n > 0) notes[n] = p.slice(1).join('|').trim(); }
      else if (key === 'uppgift' || key === 'kö' || key === 'in' || key === 'ut') rows.push({ key, v });
      else cfg[key] = v;
      return;
    }
    if (t) rows.push({ depth, t });
  });
  return { cfg, notes, rows };
}
/* En graf ur trädrader (indrag) eller nod/kant-rader. Positioner normaliseras till 0–1. */
function sokGraph(rows) {
  const txt = rows.filter(r => r.t != null);
  if (txt.some(r => /^(nod|kant)\s*:/i.test(r.t))) {
    const g = parseGraf(txt.map(r => r.t));
    const adj = g.nodes.map(() => []);
    g.edges.forEach(e => { adj[e.a.i].push(e.b.i); if (!e.dir) adj[e.b.i].push(e.a.i); });
    return { nodes: g.nodes.map(n => ({ i: n.i, name: n.name, nx: n.x / 100, ny: n.y / 100 })), adj, edges: g.edges.map(e => [e.a.i, e.b.i, e.dir]), tree: false };
  }
  const all = [], stack = [], roots = [];
  txt.forEach(r => {
    const n = { i: all.length, name: r.t, kids: [], parent: null, depth: 0 };
    while (stack.length > r.depth) stack.pop();
    const p = stack[stack.length - 1];
    if (p) { n.parent = p; n.depth = p.depth + 1; p.kids.push(n); } else roots.push(n);
    stack.push(n); all.push(n);
  });
  let slot = 0;
  const place = n => { if (!n.kids.length) { n.slot = slot++; return; } n.kids.forEach(place); n.slot = (n.kids[0].slot + n.kids[n.kids.length - 1].slot) / 2; };
  roots.forEach(place);
  const leaves = Math.max(1, slot), levels = all.reduce((m, n) => Math.max(m, n.depth + 1), 1);
  return {
    nodes: all.map(n => ({ i: n.i, name: n.name, nx: (n.slot + .5) / leaves, ny: levels > 1 ? n.depth / (levels - 1) : .5 })),
    adj: all.map(n => n.kids.map(k => k.i)), edges: all.filter(n => n.parent).map(n => [n.parent.i, n.i, true]), tree: true, leaves, levels
  };
}
function sokGoals(G, v) {
  const want = String(v || '').split(/[,;]| och /).map(s => plain(s).toLowerCase()).filter(Boolean);
  return new Set(G.nodes.filter(n => want.includes(plain(n.name).toLowerCase())).map(n => n.i));
}
function sokTrace(G, algo, goals, start) {
  const S = [], fr = [start], inFr = new Set([start]), done = [], par = {};
  const snap = (kind, cur, extra) => S.push(Object.assign({ kind, cur, fr: fr.slice(), done: done.slice() }, extra || {}));
  snap('start', -1, { added: [start] });
  for (let guard = 0; guard < 400; guard++) {
    if (!fr.length) { snap('fail', -1); break; }
    const x = algo === 'dfs' ? fr.pop() : fr.shift(); inFr.delete(x);
    if (goals.has(x)) { const path = [x]; let p = x; while (par[p] != null) { p = par[p]; path.unshift(p); } snap('goal', x, { path }); break; }
    snap('take', x);
    done.push(x);
    const add = G.adj[x].filter(y => !done.includes(y) && !inFr.has(y));
    add.forEach(y => { fr.push(y); inFr.add(y); par[y] = x; });
    snap('add', x, { added: add });
  }
  return S;
}
/* Vandring: DFS går ned och backar (stackordning, högra grenen först); BFS besöker nivå för nivå. */
function sokWalk(G, algo, start) {
  if (algo !== 'dfs') return sokTrace(G, 'bfs', new Set(), start).filter(t => t.kind === 'take').map(t => t.cur);
  const walk = [], vis = new Set();
  const go = n => { walk.push(n); vis.add(n); [...G.adj[n]].reverse().forEach(k => { if (!vis.has(k)) { go(k); walk.push(n); } }); };
  go(start);
  let last = 0; const seen = new Set(); walk.forEach((n, j) => { if (!seen.has(n)) { seen.add(n); last = j; } });
  return walk.slice(0, last + 1);
}
function sokList(names) { return names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' och ' + names[names.length - 1]; }
/* Rutnät: '#' vägg, '.' fri ruta, 'A' start, 'B' mål. */
function rnSearch(grid, algo) {
  const R = grid.length, C = Math.max(...grid.map(r => r.length)), at = (r, c) => (grid[r] || '')[c] || '#';
  let S = null, T = null;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { if (at(r, c) === 'A') S = [r, c]; if (at(r, c) === 'B') T = [r, c]; }
  if (!S) return null;
  const key = p => p[0] * C + p[1], h = p => T ? Math.abs(p[0] - T[0]) + Math.abs(p[1] - T[1]) : 0;
  const nb = p => [[-1, 0], [0, -1], [0, 1], [1, 0]].map(d => [p[0] + d[0], p[1] + d[1]]).filter(q => q[0] >= 0 && q[1] >= 0 && q[0] < R && q[1] < C && at(q[0], q[1]) !== '#');
  const par = {}, g = { [key(S)]: 0 }, done = new Set(), order = [], frontier = [];
  let cnt = 0, fr = [{ p: S, g: 0, n: cnt++ }];
  const score = e => algo === 'girig' ? h(e.p) : algo === 'astar' ? e.g + h(e.p) : 0;
  while (fr.length) {
    let e;
    if (algo === 'bfs') e = fr.shift();
    else if (algo === 'dfs') e = fr.pop();
    else { let b = 0; fr.forEach((x, j) => { const sx = score(x), sb = score(fr[b]); if (sx < sb || (sx === sb && x.n > fr[b].n)) b = j; }); e = fr.splice(b, 1)[0]; }
    const k = key(e.p);
    if (done.has(k)) continue;
    done.add(k); order.push({ p: e.p, g: e.g, h: h(e.p) });
    if (T && k === key(T)) break;
    const nexts = nb(e.p).filter(q => !done.has(key(q)));
    (algo === 'dfs' ? nexts.reverse() : nexts).forEach(q => {
      const kq = key(q);
      if (algo === 'bfs' && kq in g) return;
      if ((algo === 'girig' || algo === 'astar') && kq in g && g[kq] <= e.g + 1) return;
      g[kq] = e.g + 1; par[kq] = k; fr.push({ p: q, g: e.g + 1, n: cnt++ });
    });
    frontier.push(new Set(fr.map(x => key(x.p)).filter(x => !done.has(x))));
  }
  const found = T && done.has(key(T)), path = [];
  if (found) { let k = key(T); path.unshift(k); while (par[k] != null) { k = par[k]; path.unshift(k); } }
  return { R, C, at, S, T, key, h, order, frontier, found, path, par };
}

/* ---------- rendering ---------- */
function anim(v, def) { return (!v || v === 'auto') ? def : v; }
function A(name, delay, extra) {
  if (!name || name === 'none') return '';
  return ` data-anim="${name}"` + (delay ? ` data-delay="${delay}"` : '') + (extra || '');
}
function dramaturgyPhase(focusSteps, restoreStep, step, final) {
  if (final) return { state: 'restored', focus: -1 };
  const focus = (focusSteps || []).indexOf(step);
  if (focus >= 0) return { state: 'focus', focus };
  if (Number.isFinite(restoreStep) && step >= restoreStep) return { state: 'restored', focus: -1 };
  return { state: 'overview', focus: -1 };
}
function dramaturgyTarget(focusSteps, focusTargets, restoreStep, restoredTarget, step, final) {
  const phase = dramaturgyPhase(focusSteps, restoreStep, step, final);
  let target = -1;
  if (phase.state === 'focus') {
    const explicit = (focusTargets || [])[phase.focus];
    target = Number.isFinite(explicit) ? explicit : phase.focus;
  } else if (phase.state === 'restored' && Number.isFinite(restoredTarget)) target = restoredTarget;
  return { state: phase.state, focus: phase.focus, target };
}
function applyDramaturgy(sec, step, final) {
  if (!sec || !sec.dataset || !sec.dataset.dramaturgy) return null;
  const items = [...sec.querySelectorAll('[data-dramaturgy-item]')];
  const cues = [...sec.querySelectorAll('[data-dramaturgy-cue]')];
  const targets = [...sec.querySelectorAll('[data-dramaturgy-target]')];
  const focusNodes = cues.length ? cues : items;
  const focusSteps = focusNodes.map(el => +el.dataset.dramaturgyFocus).filter(Number.isFinite);
  const focusTargets = focusNodes.map((el, index) => {
    const n = +el.dataset.dramaturgyTarget;
    return Number.isFinite(n) ? n : index;
  });
  const restore = sec.querySelector('[data-dramaturgy-restore]');
  const restoreStep = restore ? +restore.dataset.step : NaN;
  const restoredTarget = +sec.dataset.dramaturgyRestoredTarget;
  const staticState = final || sec.dataset.dramaturgyStatic === 'true' || !!sec.closest('.static');
  const phase = dramaturgyTarget(focusSteps, focusTargets, restoreStep, restoredTarget, step, staticState);
  sec.dataset.dramaturgyState = phase.state;
  if (phase.state === 'focus') sec.dataset.dramaturgyFocus = String(phase.target);
  else delete sec.dataset.dramaturgyFocus;
  sec.querySelectorAll('[data-dramaturgy-in]').forEach(el => {
    const ids = el.dataset.dramaturgyIn.split(' '), on = phase.state === 'focus' && ids.includes(String(phase.target));
    el.classList.toggle('dramaturgy-current', on);
    const one = ids.length === 1 && ids[0] !== '' ? +ids[0] : NaN;
    el.classList.toggle('dramaturgy-past', phase.state === 'focus' && one < phase.target);
    el.classList.toggle('dramaturgy-future', phase.state === 'focus' && one > phase.target);
  });
  /* En följare (t.ex. en fokusram) glider till det aktuella elementets data-rect: "x y bredd höjd". */
  sec.querySelectorAll('[data-dramaturgy-follow]').forEach(fl => {
    const cur = phase.state === 'focus' ? sec.querySelector('.dramaturgy-current[data-rect]') : null;
    if (cur) { const [x, y, w, h] = cur.dataset.rect.split(' '); fl.style.setProperty('--fx', x + 'px'); fl.style.setProperty('--fy', y + 'px'); fl.style.setProperty('--fw', w + 'px'); fl.style.setProperty('--fhh', h + 'px'); }
    fl.classList.toggle('on', !!cur);
  });
  const actors = targets.length ? targets : items;
  actors.forEach((el, index) => {
    const explicit = +el.dataset.dramaturgyIndex;
    const actorIndex = Number.isFinite(explicit) ? explicit : index;
    el.classList.toggle('dramaturgy-current', phase.target >= 0 && actorIndex === phase.target);
    el.classList.toggle('dramaturgy-past', phase.target >= 0 && actorIndex < phase.target);
    el.classList.toggle('dramaturgy-future', phase.target >= 0 && actorIndex > phase.target);
  });
  /* Algoritmens tankar skrivs fram som i en kommandotolk när de blir aktuella. */
  if (!staticState && typeof document !== 'undefined') sec.querySelectorAll('.say-term').forEach(el => {
    const host = el.closest('.dramaturgy-current, [data-dramaturgy-target], [data-dramaturgy-in]') || el;
    const on = phase.state === 'focus' && host.classList.contains('dramaturgy-current');
    if (on && el.dataset.typed !== '1') { el.dataset.typed = '1'; typeOut(el, 120, true); }
    else if (!on && el.dataset.typed === '1') { delete el.dataset.typed; if (el._type) el._type.finish(); }
  });
  let progress = 0;
  if (phase.state === 'restored') progress = 1;
  else if (phase.state === 'focus' && focusNodes[phase.focus]) {
    const explicit = parseFloat(focusNodes[phase.focus].dataset.dramaturgyProgress);
    progress = Number.isFinite(explicit) ? explicit : (focusNodes.length > 1 ? phase.focus / (focusNodes.length - 1) : 1);
  }
  sec.style.setProperty('--dramaturgy-progress', String(Math.max(0, Math.min(1, progress))));
  const current = phase.state === 'focus' ? actors.find((el, index) => {
    const explicit = +el.dataset.dramaturgyIndex;
    return (Number.isFinite(explicit) ? explicit : index) === phase.target;
  }) : null;
  if (current && current.dataset.imageX) {
    sec.style.setProperty('--image-active-x', `${current.dataset.imageX}%`);
    sec.style.setProperty('--image-active-y', `${current.dataset.imageY}%`);
    sec.style.setProperty('--image-active-scale', current.dataset.imageScale || '1.35');
    if (sec.dataset.imageMode === 'guided') {
      const x = +current.dataset.imageX, y = +current.dataset.imageY;
      const w = +current.dataset.imageW, h = +current.dataset.imageH;
      const z = Math.max(1, Math.min(Number(sec.dataset.guidedMaxzoom)||2.2, 82 / Math.max(w, 1), 70 / Math.max(h, 1)));
      const shift = (at, target) => Math.max(50 * (1 - z), Math.min(50 * (z - 1), target - at * z + 50 * (z - 1)));
      sec.style.setProperty('--guided-camera', `translate(${shift(x, 50)}%,${shift(y, 44)}%) scale(${z})`);
      const bottom = 50 + z * (y + h / 2 - 50) + shift(y, 44);
      sec.dataset.guidedCaption = bottom > 86 ? 'top' : 'bottom';
      sec.style.setProperty('--guided-border', `${3 / z}px`);
      for (const [key, value] of Object.entries({x,y,w,h})) sec.style.setProperty(`--guided-${key}`, `${value}%`);
    }
  }
  return phase;
}
function renderSlide(sl, i, deck, img) {
  img = img || (() => '');
  const L = LAYOUTS[sl.layout] ? sl.layout : 'bullets';
  const ta = sl.ta || 'auto', ba = sl.ba || 'auto';
  const steps = sl.steps !== false;
  const focus = FOCUS_STYLES[sl.focus] ? sl.focus : (sl.dim || (['bro','etapper','vagval','lager','resonemang','helhet','skiften','prisma','verkningar','belagg','sammanflode'].includes(L) && sl.dim !== false) ? 'soft' : 'none');
  const dim = steps && focus !== 'none';
  let k = 0;
  const st = (anm) => ` data-step="${++k}" data-step-anim="${anm}"`;
  const tid = (t) => ` data-id="t-${hash(plain(t))}"`;
  const title = sl.title || '';
  const TA = themeOf(deck).ta;
  const tA = (def) => { if (ta && ta !== 'auto') return ta; const t = TA || def; return (t === 'type' && plain(title).length > 48) ? 'rise' : t; };
  const H2 = (cls, def) => title ? `<h2${cls ? ` class="${cls}"` : ''}${tid(title)}${A(tA(def))}>${fmt(title)}</h2>` : '';
  let attrs = '';
  const bodyA = anim(ba, 'rise');
  const stepA = (def) => anim(ba, def);
  const list = (items, cls, animName, delay) => {
    const its = lines(items);
    if (!its.length) return '';
    const dense = (its.length > 6 || (L === 'split' && its.length > 4)) ? ' dense' : '';
    const li = its.map(t => {
      const sub = /^(\s{2,}|\t|- )/.test(t);
      const txt = t.replace(/^(\s+|- )/, '');
      return `<li${sub ? ' class="sub"' : ''}${steps && animName !== 'none' ? st(animName) : ''}>${fmt(txt)}</li>`;
    }).join('');
    const group = (!steps && animName !== 'none') ? A(animName, delay, ' data-stagger="110"') : '';
    return `<ul class="${cls}${dense}"${dim && steps ? ' data-dim' : ''}${group}>${li}</ul>`;
  };
  const figure = (ref, animName, delay) => {
    const src = ref ? img(ref) : '';
    const inner = src ? `<img src="${esc(src)}" alt="${esc(sl.alt || plain(title) || 'Bild')}"${ref ? ` data-id="i-${hash(ref)}"` : ''}>` : `<div class="ph">Ingen bild vald</div>`;
    return `<figure class="fig"${A(animName, delay)}>${inner}</figure>`;
  };
  let body = '', cls = '';
  switch (L) {
    case 'title': {
      const long = plain(title).length > 16 ? ' class="long"' : '';
      body = `<h1${long}${title ? tid(title) : ''}${A(tA('blur'))}>${fmt(title || 'Titel')}</h1>` +
        (sl.text ? `<p class="lead"${A(anim(ba, 'rise'), 350)}>${fmt(sl.text)}</p>` : '') +
        (sl.caption ? `<p class="by"${A(anim(ba, 'fade'), 800)}>${fmt(sl.caption)}</p>` : '');
      break;
    }
    case 'cards': {
      const its = lines(sl.items).map(t => { const p = t.split('|'); return { h: (p.length > 1 ? p[0] : '').trim(), t: (p.length > 1 ? p.slice(1).join('|') : p[0]).trim() }; });
      const side = !!sl.image && !sl.banner;
      if (side) cls = 'side' + (sl.flip ? ' flip' : '');
      const n = side ? 1 : (its.length === 4 ? 2 : Math.max(1, Math.min(3, its.length)));
      const li = its.map(o => `<li${steps && bodyA !== 'none' ? st(bodyA) : ''}>${o.h ? `<h3>${fmt(o.h)}</h3>` : ''}${o.t ? `<p>${fmt(o.t)}</p>` : ''}</li>`).join('');
      const grp = (!steps && bodyA !== 'none') ? A(bodyA, 350, ' data-stagger="140"') : '';
      body = H2('', 'words') + (sl.text ? `<p class="lead"${A(anim(ba, 'fade'), 300)}>${fmt(sl.text)}</p>` : '') +
        `<ul class="cards${its.length > 3 && side ? ' dense' : ''}" style="--cols:${n}"${dim && steps ? ' data-dim' : ''}${grp}>${li}</ul>` + (steps && bodyA !== 'none' && its.length > 1 ? `<i class="fx-done"${st('none')} aria-hidden="true"></i>` : '') +
        (side ? figure(sl.image, anim(ba, 'zoom') === 'rise' ? 'zoom' : anim(ba, 'zoom'), 200) : '');
      break;
    }
    case 'section':
      body = (sl.caption ? `<p class="part"${A(anim(ba, 'fade'))}>${fmt(sl.caption)}</p>` : '') +
        `<h2${tid(title)}${A(tA('words'), 150)}>${fmt(title)}</h2>` +
        (sl.text ? `<p class="lead"${A(anim(ba, 'rise'), 600)}>${fmt(sl.text)}</p>` : '');
      break;
    case 'statement':
      body = (sl.caption ? `<p class="part"${A(anim(ba, 'fade'))}>${fmt(sl.caption)}</p>` : '') +
        `<h2${plain(title).length > 70 ? ' class="long"' : ''}${tid(title)}${A(tA('words'), 100)}>${fmt(title)}</h2>` +
        (sl.text ? `<p class="lead"${A(anim(ba, 'rise'), 700)}>${fmt(sl.text)}</p>` : '');
      break;
    case 'bullets':
      body = H2('', 'words') + (sl.text ? `<p class="lead"${A(anim(ba, 'fade'), 300)}>${fmt(sl.text)}</p>` : '<div></div>') +
        list(sl.bullets, 'points', bodyA, 350);
      break;
    case 'split': {
      cls = sl.flip ? 'flip' : '';
      const text = `<div class="text">${H2('', 'words')}${sl.text ? `<p class="lead"${A(anim(ba, 'fade'), 300)}>${fmt(sl.text)}</p>` : ''}${list(sl.bullets, 'points', bodyA, 400)}</div>`;
      body = text + figure(sl.image, anim(ba, 'zoom') === 'rise' ? 'zoom' : anim(ba, 'zoom'), 250);
      break;
    }
    case 'image':
      body = figure(sl.image, anim(ba, 'zoom'), 0) +
        ((title || sl.caption) ? `<div class="cap"${A(anim(ta, 'rise'), 400)}>${title ? `<h2${tid(title)}>${fmt(title)}</h2>` : '<span></span>'}${sl.caption ? `<p>${fmt(sl.caption)}</p>` : ''}</div>` : '');
      break;
    case 'bildregi': {
      const d = normalizeImageDirection(sl), src = sl.image ? img(sl.image) : '';
      if(d.mode === 'guided') attrs += ` data-guided-copy="${d.copy}" data-guided-maxzoom="${d.maxZoom}"`;
      const duration = d.speed === 'fast' ? '8s' : d.speed === 'medium' ? '14s' : '22s';
      const vars = [`--image-start-x:${d.start[0]}%`,`--image-start-y:${d.start[1]}%`,`--image-start-scale:${Math.max(1,d.start[2])}`,`--image-end-x:${d.end[0]}%`,`--image-end-y:${d.end[1]}%`,`--image-end-scale:${Math.max(1,d.end[2])}`,`--image-safe-x:${d.safe[0]}%`,`--image-safe-y:${d.safe[1]}%`,`--image-safe-w:${d.safe[2]}%`,`--image-safe-h:${d.safe[3]}%`,`--image-shade-x:${d.shade[0]}%`,`--image-shade-y:${d.shade[1]}%`,`--image-shade-w:${d.shade[2]}%`,`--image-shade-h:${d.shade[3]}%`,`--image-shade-opacity:${Math.max(0,Math.min(1,d.shade[4]))}`,`--image-duration:${duration}`].join(';');
      const image = src ? `<img src="${esc(src)}" alt="${esc(sl.alt || plain(title) || 'Bild')}" data-id="i-${hash(sl.image)}">` : `<div class="ph">Ingen bild vald</div>`;
      const copy = (title || sl.text || sl.caption) ? `<div class="ir-copy">${sl.caption ? `<p class="ir-kicker">${fmt(sl.caption)}</p>` : ''}${title ? `<h2${plain(title).length > 48 ? ' class="long"' : ''}${tid(title)}>${fmt(title)}</h2>` : ''}${sl.text ? `<p>${fmt(sl.text)}</p>` : ''}</div>` : '';
      if (d.mode === 'live') {
        const camera = tuple => {
          const z = Math.max(1, Math.min(3, tuple[2]));
          const at = v => Math.max(50 / z, Math.min(100 - 50 / z, v));
          return `translate(${((50 - at(tuple[0])) * z).toFixed(3)}%,${((50 - at(tuple[1])) * z).toFixed(3)}%) scale(${z})`;
        };
        const film = sl.video ? img(sl.video) : '';
        const video = film ? `<video class="ir-live-video" data-film-src="${esc(film)}" muted playsinline preload="none" aria-label="${esc(sl.alt || plain(title) || 'Film')}"></video>` : '';
        const cues = steps ? `<i data-live-zoom${st('none')} aria-hidden="true"></i><i data-live-play${st('none')} aria-hidden="true"></i>` : '';
        body = `<div class="ir-stage" data-image-crop="${d.crop}" style="${vars};--live-start:${camera(d.start)};--live-end:${camera(d.end)}"><div class="ir-live-camera">${image}${video}</div>${copy ? '<div class="ir-shade" aria-hidden="true"></div>' + copy : ''}${cues}</div>`;
        attrs += ` data-image-mode="live" data-live-state="overview"`;
        break;
      }
      // Första markeringen kan visas direkt. En film på första steget behöver alltid ett eget klick.
      const direct = steps && d.mode === 'guided' && d.startFocus && d.details.length > 0 &&
        !(sl.video && sl.videoFocus === d.details[0].id);
      if (direct) attrs += ' data-guided-start="focus"';
      const showChapter = direct || (d.mode === 'guided' && d.copy === 'chapter');
      const chapter = showChapter && sl.caption ? `<span class="ir-chapter">${fmt(sl.caption)}</span>` : '';
      const detailNodes = d.details.map((o, index) => {
        const scale = Math.max(1.16, Math.min(2.1, 72 / Math.max(o.w, o.h, 12)));
        return `<div class="ir-detail${o.x > 58 ? ' ir-detail-left' : ''}${o.y > 64 ? ' ir-detail-up' : ''}${o.y < 42 ? ' ir-detail-down' : ''}" data-image-detail-id="${esc(o.id)}" data-dramaturgy-item data-dramaturgy-focus="${direct ? index : index + 1}" data-image-x="${o.x}" data-image-y="${o.y}" data-image-w="${o.w}" data-image-h="${o.h}" data-image-scale="${scale.toFixed(3)}" style="--detail-x:${o.x}%;--detail-y:${o.y}%;--detail-w:${o.w}%;--detail-h:${o.h}%"${steps && (!direct || index > 0) ? st('none') : ''}><i aria-hidden="true"></i><div>${chapter}<b>${fmt(o.label)}</b>${o.note ? `<p>${fmt(o.note)}</p>` : ''}</div></div>`;
      }).join('');
      let semantic = '', restore = '';
      if (d.mode === 'detail' || d.mode === 'spotlight' || d.mode === 'guided') {
        semantic = detailNodes;
        restore = steps && d.restore ? `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>` : '';
      } else if (d.mode === 'reveal') semantic = detailNodes;
      const focusFilm = sl.video && sl.videoFocus && ['spotlight','guided'].includes(d.mode) ? `<video class="ir-live-video" data-film-src="${esc(img(sl.video))}" data-film-focus="${esc(sl.videoFocus)}" muted playsinline preload="none" aria-label="${esc(sl.alt || plain(title) || 'Film')}"></video>` : '';
      const guidedFrame = d.mode === 'guided' ? '<div class="ir-guided-frame" aria-hidden="true"></div>' : '';
      body = `<div class="ir-stage" data-image-stage data-image-mode="${d.mode}" data-image-crop="${d.crop}" data-image-direction="${d.direction}" style="${vars}"><div class="ir-camera">${image}${focusFilm}${guidedFrame}</div><div class="ir-shade" aria-hidden="true"></div><div class="ir-spotlight" aria-hidden="true"></div><div class="ir-safe" data-safe-area aria-hidden="true"></div>${semantic}${copy}${restore}</div>`;
      attrs += ` data-dramaturgy="image-direction" data-dramaturgy-state="${steps && d.mode !== 'hero' ? 'overview' : 'restored'}"${steps && d.mode !== 'hero' ? '' : ' data-dramaturgy-static="true"'} data-image-mode="${d.mode}"`;
      break;
    }
    case 'terminal': {
      const d = normalizeTextDirection(sl), total = Math.max(1, d.items.length);
      const rows = d.items.map((o, index) => {
        const n = steps ? ++k : 0;
        const stepAttr = steps ? ` data-step="${n}" data-step-anim="${ba === 'none' || o.role === 'command' ? 'none' : o.animation}"` : '';
        const commandStep = steps && o.role === 'command' ? ` data-step="${n}" data-step-anim="${ba === 'none' ? 'none' : 'type'}"` : '';
        const prefix = o.role === 'command' ? '<span class="term-prompt" aria-hidden="true">›</span>' : o.role === 'prompt' ? '<span class="term-prompt" aria-hidden="true">$</span>' : '<span class="term-gutter" aria-hidden="true"></span>';
        return `<div class="term-row" data-semantic-role="${o.role}" data-dramaturgy-item data-dramaturgy-focus="${n}" data-dramaturgy-progress="${((index + 1) / total).toFixed(3)}"${stepAttr}>${prefix}<code${commandStep}>${fmt(o.content)}</code>${o.annotation ? `<aside>${fmt(o.annotation)}</aside>` : ''}</div>`;
      }).join('');
      body = `<header class="term-heading">${sl.caption ? `<p>${fmt(sl.caption)}</p>` : ''}${title ? `<h2${tid(title)}>${fmt(title)}</h2>` : ''}</header><div class="term-window"><div class="term-chrome" aria-hidden="true"><i></i><i></i><i></i><span>scen / narrative</span></div><div class="term-log">${rows}</div></div>`;
      attrs += ` data-dramaturgy="semantic-text" data-dramaturgy-state="${steps ? 'overview' : 'restored'}" data-dramaturgy-reveal="progressive" data-text-mode="terminal"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'kodforklaring': {
      const d = normalizeTextDirection(sl), codeLines = String(sl.text || '').split(String.fromCharCode(13)).join('').split('\n');
      const focusByLine = new Map(); d.items.forEach((o, index) => { if (!focusByLine.has(o.line)) focusByLine.set(o.line, { ...o, index }); });
      const codeHtml = (raw, item) => {
        if (!item || !item.token) return esc(raw);
        const at = raw.indexOf(item.token);
        if (at < 0) return esc(raw);
        return esc(raw.slice(0, at)) + `<mark data-code-token>${esc(item.token)}</mark>` + esc(raw.slice(at + item.token.length));
      };
      const renderedLines = codeLines.map((raw, index) => {
        const item = focusByLine.get(index + 1), target = item ? ` data-dramaturgy-target data-dramaturgy-index="${item.index}"` : '';
        return `<div class="code-line" data-code-line="${index + 1}"${target}><span>${String(index + 1).padStart(2, '0')}</span><code>${codeHtml(raw, item)}</code></div>`;
      }).join('');
      const annotations = d.items.map((o, index) => `<aside class="code-note" data-dramaturgy-target data-dramaturgy-index="${index}"><b>${fmt(o.annotation || `Rad ${o.line}`)}</b>${o.result ? `<p>${fmt(o.result)}</p>` : ''}</aside>`).join('');
      const cues = d.items.map((o, index) => { const n = steps ? ++k : 0; return steps ? `<span data-dramaturgy-cue data-dramaturgy-focus="${n}" data-dramaturgy-target="${index}" data-step="${n}" data-step-anim="none" aria-hidden="true"></span>` : ''; }).join('');
      const restore = steps ? `<span data-dramaturgy-restore data-step="${++k}" data-step-anim="none" aria-hidden="true"></span>` : '';
      body = `<header class="code-heading">${sl.caption ? `<p>${fmt(sl.caption)}</p>` : ''}${title ? `<h2${tid(title)}>${fmt(title)}</h2>` : ''}</header><div class="code-stage"><div class="code-editor${codeLines.length > 10 ? ' dense' : ''}"><div class="code-tab"><i></i><span>${/^\s*(def |class |import |from \S+ import)/m.test(String(sl.text || '')) ? 'exempel.py' : 'exempel.js'}</span></div><div class="code-lines">${renderedLines}</div></div><div class="code-notes">${annotations}</div>${cues}${restore}</div>`;
      attrs += ` data-dramaturgy="semantic-text" data-dramaturgy-state="${steps ? 'overview' : 'restored'}" data-text-mode="code"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'typografisk':
    case 'texttempo': {
      const d = normalizeTextDirection(sl);
      const sequence = d.items.length ? d.items : [{ id: `${d.mode}-1`, role: 'statement', content: title || sl.text || 'En mening.', annotation: '' }];
      const frames = sequence.map((o, index) => { const length = plain(o.content).length, size = length > 78 ? ' type-long' : length > 52 ? ' type-medium' : length < 10 ? ' type-short' : ''; return `<div class="type-frame${size}" data-semantic-role="${o.role}" data-dramaturgy-target data-dramaturgy-index="${index}"><p>${fmt(o.content)}</p>${o.annotation ? `<small>${fmt(o.annotation)}</small>` : ''}</div>`; }).join('');
      const cues = sequence.slice(1).map((o, offset) => { const n = steps ? ++k : 0, target = offset + 1; return steps ? `<span data-dramaturgy-cue data-dramaturgy-focus="${n}" data-dramaturgy-target="${target}" data-step="${n}" data-step-anim="none" aria-hidden="true"></span>` : ''; }).join('');
      body = `${sl.caption ? `<p class="type-kicker">${fmt(sl.caption)}</p>` : ''}<div class="type-sequence" data-text-sequence>${frames}${cues}</div>`;
      attrs += ` data-dramaturgy="semantic-text" data-dramaturgy-state="${steps ? 'overview' : 'restored'}" data-dramaturgy-overview-target="0" data-dramaturgy-restored-target="${sequence.length - 1}" data-text-mode="${d.mode}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'compare': {
      const col = (h, items, dir) => `<div>${h ? `<h3${A(steps ? 'fade' : anim(ba, dir), 200)}>${fmt(h)}</h3>` : ''}${list(items, 'cl', anim(ba, dir), 300)}</div>`;
      body = H2('', 'words') + (sl.text ? `<p class="lead"${A(anim(ba, 'fade'), 300)}>${fmt(sl.text)}</p>` : '') + `<div class="cols">${col(sl.lt, sl.lb, 'left')}${col(sl.rt, sl.rb, 'right')}</div>`;
      break;
    }
    case 'table': {
      const rows = (sl.table && sl.table.rows) || [];
      const header = !!(sl.table && sl.table.header) && rows.length > 1;
      const reveal = (sl.table && sl.table.reveal) || 'none';
      if (reveal === 'rest') attrs += ' data-table-reveal="rest"';
      const ncols = rows.reduce((m, r) => Math.max(m, r.length), 0);
      const dense = ncols >= 7 ? ' class="dense xdense"' : (rows.length > 7 || ncols > 5 ? ' class="dense"' : '');
      const stepA = anim(ba, 'fade') === 'none' ? 'fade' : anim(ba, 'fade');
      let h = '';
      rows.forEach((r, ri) => {
        const isHead = header && ri === 0;
        const cells = [];
        const restStep = (steps && !isHead && reveal === 'rest') ? ` data-step="${++k}" data-step-anim="${stepA}"` : '';
        for (let c = 0; c < ncols; c++) {
          const v = r[c] == null ? '' : r[c];
          if (isHead) cells.push(`<th>${fmt(v)}</th>`);
          else if (reveal === 'answers' && c === ncols - 1) cells.push(`<td class="ans"${st(stepA)}>${fmt(v)}</td>`);
          else if (restStep && c > 0) cells.push(`<td class="ans"${restStep}>${fmt(v)}</td>`);
          else cells.push(`<td>${fmt(v)}</td>`);
        }
        const rowStep = (!isHead && reveal === 'rows') ? st(stepA) : '';
        h += `<tr${rowStep}>${cells.join('')}</tr>`;
      });
      const tA = reveal === 'none' ? A(anim(ba, 'rise'), 300) : A(anim(ba, 'fade'), 250);
      body = H2('', 'words') + `<div class="tbl-wrap"${tA}><table${dense}>${h}</table></div>`;
      if (reveal === 'cases') {
        const labels = header ? rows[0] : Array.from({length:ncols}, (_, c) => String(c + 1));
        const cases = header ? rows.slice(1) : rows;
        const frames = cases.map((r, ri) => {
          const question = ri && steps ? st('none') : '';
          const answer = steps ? st('none') : '';
          return `<article class="tbl-case"${question}><p class="tbl-case-number">${ri + 1} / ${cases.length}</p><h3>${fmt(r[0] || '')}</h3><span class="tbl-case-answer"${answer} aria-hidden="true"></span><dl>${labels.slice(1).map((label, c) => `<div><dt>${fmt(label).replace(/\\n/g, '<br>')}</dt><dd>${fmt(r[c + 1] || '')}</dd></div>`).join('')}</dl></article>`;
        }).join('');
        body += `<div class="tbl-cases">${frames}</div><span class="tbl-overview"${steps ? st('none') : ''} aria-hidden="true"></span>`;
        attrs += ' data-table-cases="true"';
      }
      break;
    }
    case 'number':
      body = (title ? `<p class="label"${tid(title)}${A(anim(ta, 'fade'))}>${fmt(title)}</p>` : '') +
        `<p class="big"${A(anim(ba, 'count') === 'rise' ? 'count' : anim(ba, 'count'), 150)}>${fmt(sl.number || '0')}</p>` +
        (sl.text ? `<p class="unit"${A('rise', 700)}>${fmt(sl.text)}</p>` : '');
      break;
    case 'timeline': {
      const its = lines(sl.items).slice(0, 6).map(t => {
        const p = t.split('|');
        return { when: (p[0] || '').trim(), title: (p[1] || '').trim(), detail: p.slice(2).join('|').trim() };
      });
      const n = Math.max(1, its.length);
      const dense = n >= 5 || Math.max(0, ...its.map(o => plain(o.title + ' ' + o.detail).length)) > 80;
      const li = its.map((o, j) => {
        const progress = n > 1 ? j / (n - 1) : 1;
        const step = steps ? st('none') : '';
        return `<li class="tl-item" data-dramaturgy-item data-dramaturgy-focus="${j + 1}" data-dramaturgy-progress="${progress.toFixed(4)}"${step}><i class="tl-marker" aria-hidden="true"><span>${String(j + 1).padStart(2, '0')}</span></i><div class="tl-copy"><b class="tl-when">${fmt(o.when || String(j + 1))}</b><h3>${fmt(o.title || 'Händelse')}</h3>${o.detail ? `<p>${fmt(o.detail)}</p>` : ''}</div></li>`;
      }).join('');
      const restore = steps ? `<span class="dramaturgy-restore" data-dramaturgy-restore${st('none')} aria-hidden="true"></span>` : '';
      body = H2('', 'words') + (sl.text ? `<p class="lead tl-lead"${A(anim(ba, 'fade'), 250)}>${fmt(sl.text)}</p>` : '') +
        `<div class="tl-stage tl-count-${n}${dense ? ' tl-dense' : ''}" style="--n:${n}"${A(anim(ba, 'fade'), 200)}><div class="tl-rail" aria-hidden="true"><i class="tl-progress"></i></div><ol>${li}</ol>${restore}</div>`;
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'question': {
      const its = lines(sl.bullets);
      const opts = its.length ? `<ol class="opts"${A(anim(ba, 'pop'), 500, ' data-stagger="120"')}>${its.map((t, j) => `<li${/^\*\s*/.test(t) ? ' class="correct"' : ''}><b>${String.fromCharCode(65 + j)}</b><span>${fmt(t.replace(/^\*\s*/, ''))}</span></li>`).join('')}</ol>` : '';
      body = `<h2${tid(title)}${A(tA('words'))}>${fmt(title || 'Fråga?')}</h2>` + opts +
        (sl.answer ? `<p class="answer"${st('rise')}><b>Svar</b>${fmt(sl.answer)}</p>` : '');
      break;
    }
    case 'poll': {
      const its = lines(sl.bullets);
      let right = -1;
      const li = its.map((t, j) => {
        const ok = /^\*\s*/.test(t); if (ok && right < 0) right = j;
        return `<li${ok ? ' class="correct"' : ''} style="--p:0"><b>${String.fromCharCode(65 + j)}</b><span class="t">${fmt(t.replace(/^\*\s*/, ''))}</span><span class="pbar"></span><span class="n">0</span></li>`;
      }).join('');
      body = `<h2${tid(title)}${A(tA('words'))}>${fmt(title || 'Vad tror du?')}</h2>` +
        (sl.text ? `<p class="lead"${A('fade', 300)}>${fmt(sl.text)}</p>` : '') +
        `<ol class="poll"${A(anim(ba, 'rise'), 450, ' data-stagger="110"')}>${li}</ol>` +
        (right >= 0 ? `<p class="poll-reveal"${st('fade')}>Rätt svar: <b>${String.fromCharCode(65 + right)}</b>${sl.answer ? ' · ' + fmt(sl.answer) : ''}</p>` : '');
      break;
    }
    case 'reflect': {
      const min = Math.max(0.25, parseFloat(String(sl.minutes || '2').replace(',', '.')) || 2);
      const secs = Math.round(min * 60);
      const its = lines(sl.bullets);
      body = (sl.caption ? `<p class="part"${A('fade')}>${fmt(sl.caption)}</p>` : `<p class="part"${A('fade')}>Reflektion</p>`) +
        `<h2${tid(title)}${A(tA('words'), 100)}>${fmt(title || 'Vad tänker du?')}</h2>` +
        (sl.text ? `<p class="lead"${A('fade', 600)}>${fmt(sl.text)}</p>` : '') +
        (its.length ? `<ol class="tps"${A('rise', 800, ' data-stagger="140"')}>${its.map((t, j) => `<li><b>${j + 1}</b>${fmt(t)}</li>`).join('')}</ol>` : '') +
        `<div class="timer" data-timer="${secs}"${st('pop')}><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="trk" cx="60" cy="60" r="52"/><circle class="arc" cx="60" cy="60" r="52" pathLength="100"/></svg><span class="tt">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</span></div>`;
      cls = 'hastimer';
      break;
    }
    case 'define':
      body = (sl.caption ? `<p class="part"${A('fade')}>${fmt(sl.caption)}</p>` : '') +
        `<h1 class="term"${title ? tid(title) : ''}${A(tA('blur'))}>${fmt(title || 'Begrepp')}</h1>` +
        (sl.text ? `<p class="def"${A(anim(ba, 'rise'), 450)}>${fmt(sl.text)}</p>` : '') +
        (sl.example ? `<p class="ex"${st('rise')}><b>Exempel</b>${fmt(sl.example)}</p>` : '');
      break;
    case 'chat': {
      const its = lines(sl.items).map(t => { const p = t.split('|'); return p.length > 1 ? { who: p[0].trim(), t: p.slice(1).join('|').trim() } : { who: 'AI', t: t.trim() }; });
      const li = its.map(o => { const ai = /^(ai|claude|chatgpt|gpt|bot|assistent|copilot|gemini)/i.test(o.who); return `<li class="msg ${ai ? 'ai' : 'me'}"${steps ? st(ai ? 'rise' : 'left') : ''}><span class="who">${fmt(o.who)}</span><p>${fmt(o.t)}</p></li>`; }).join('');
      body = H2('', 'words') + `<ol class="chat"${!steps ? A('rise', 300, ' data-stagger="220"') : ''}>${li}</ol>`;
      break;
    }
    case 'duo': {
      const its = lines(sl.items).slice(0, 3).map(t => { const p = t.split('|'); return { n: (p[0] || '').trim(), t: p.slice(1).join('|').trim() }; });
      body = H2('', 'words') + `<div class="duo" style="--n:${Math.max(1, its.length)}">${its.map((o, j) => `<div${steps && j > 0 ? st('rise') : A('rise', 250)}><p class="big"${A('count', 300 + j * 200)}>${fmt(o.n)}</p><p class="unit">${fmt(o.t)}</p></div>`).join('')}</div>` +
        (sl.text ? `<p class="lead"${steps ? st('fade') : A('fade', 900)}>${fmt(sl.text)}</p>` : '');
      break;
    }
    case 'omslag': {
      const n = plain(title).length;
      const size = n <= 14 ? 't-s' : n <= 34 ? 't-m' : 't-l';
      const src = sl.image ? img(sl.image) : '';
      cls = 'omslag' + (src ? ' hasimg' : '');
      body = (sl.number ? `<div class="om-num" aria-hidden="true"${A('fade', 0, ' data-duration="2400"')}>${esc(sl.number)}</div>` : '') +
        `<div class="om-text"><div class="om-rule"${A('grow', 100)}></div>` +
        (sl.caption ? `<p class="kicker"${A('fade', 300)}>${fmt(sl.caption)}</p>` : '') +
        `<h1 class="om-title ${size}"${title ? tid(title) : ''}${A(tA('mask'), 420)}>${fmt(title || 'Rubrik')}</h1>` +
        (sl.text ? `<p class="om-body"${A(anim(ba, 'rise'), 900)}>${fmt(sl.text)}</p>` : '') + `</div>` +
        (src ? `<figure class="om-img"${A('reveal', 150)}><img src="${esc(src)}" alt="${esc(sl.alt || '')}" data-id="i-${hash(sl.image)}"></figure>` : '');
      break;
    }
    case 'karta': {
      const dims = lines(sl.items).map(t => { const p = t.split('|'); return { n: p[0].trim(), d: p.slice(1).join('|').trim() }; });
      /* aktiv: 2 markerar en del, aktiv: 1, 2 flera. Etiketten Här är vi hamnar på den första. */
      const act = new Set(String(sl.active || '').split(/[^0-9]+/).map(x => parseInt(x, 10)).filter(x => x > 0)), first = act.size ? Math.min(...act) : 0;
      const n = Math.max(1, dims.length);
      const cols = n > 4 ? Math.ceil(n / 2) : n;
      const li = dims.map((o, j) => {
        const on = act.has(j + 1), off = act.size && !on;
        return `<li class="${on ? 'on' : ''}${off ? 'off' : ''}" data-id="map-${j}"${steps && !act.size ? st('rise') : ''}><span class="no">${String(j + 1).padStart(2, '0')}</span><b>${fmt(o.n)}</b>${o.d ? `<span class="d">${fmt(o.d)}</span>` : ''}${j + 1 === first ? '<em class="here">Här är vi</em>' : ''}</li>`;
      }).join('');
      cls = n > 4 ? 'rows2' : '';
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'words') +
        (sl.text ? `<p class="lead"${A('fade', 300)}>${fmt(sl.text)}</p>` : '') +
        `<div class="map" style="--cols:${cols}"><div class="map-line"${A('grow', 250)}></div><ol${(!steps || act.size) ? A(act.size ? 'fade' : bodyA, 350, ' data-stagger="90"') : ''}>${li}</ol></div>`;
      break;
    }
    case 'triad': {
      const its = lines(sl.items && lines(sl.items).length ? sl.items : sl.bullets);
      const pA = anim(ba, 'mask');
      const li = its.map(t => { const p = t.split('|'); return `<li${steps ? st(pA) : ''}>${p.length > 1 ? `<b>${fmt(p[0].trim())}</b><span>${fmt(p.slice(1).join('|').trim())}</span>` : `<span>${fmt(t)}</span>`}</li>`; }).join('');
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('small', 'words') +
        `<ol class="triad"${!steps ? A(pA, 300, ' data-stagger="220"') : ''}>${li}</ol>` +
        (sl.text ? `<p class="landing"${steps ? st('mask') : A('mask', 1200)}>${fmt(sl.text)}</p>` : '');
      break;
    }
    case 'motsats': {
      const its = lines(sl.items).map(t => { const p = t.split('|'); return p.length > 1 ? { h: p[0].trim(), t: p.slice(1).join('|').trim() } : { h: '', t: t.trim() }; });
      const [a, b, note] = its;
      const src = sl.image && !sl.banner ? img(sl.image) : '';
      if (src) cls = 'imgside' + (sl.flip ? ' flip' : '');
      const side = (o, k, dir) => o ? `<div class="side ${k}"${steps ? st(dir) : A(dir, k === 'a' ? 300 : 500)}>${o.h ? `<span class="tag">${fmt(o.h)}</span>` : ''}<p>${fmt(o.t)}</p></div>` : '';
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="duel">${side(a, 'a', 'left')}<div class="vs" aria-hidden="true"${A('fade', 200)}>/</div>${side(b, 'b', 'right')}</div>` +
        (note ? `<p class="note"${steps ? st('fade') : A('fade', 800)}>${note.h ? `<b>${fmt(note.h)}</b>` : ''}<span>${fmt(note.t)}</span></p>` : '') +
        (src ? `<figure class="side-img"${A('reveal', 0)}><img src="${esc(src)}" alt="${esc(sl.alt || '')}" data-id="i-${hash(sl.image)}"></figure>` : '');
      break;
    }
    case 'bildkant': {
      const src = sl.image ? img(sl.image) : '';
      cls = sl.flip ? 'flip' : '';
      body = (src ? `<figure class="bk-img"${A(sl.flip ? 'cornerb' : 'corner', 0)}><img src="${esc(src)}" alt="${esc(sl.alt || '')}" data-id="i-${hash(sl.image)}"></figure>` : '') +
        `<div class="bk-text">${sl.caption ? `<p class="kicker"${A('fade', 300)}>${fmt(sl.caption)}</p>` : ''}${H2('', 'mask')}` +
        (sl.text ? `<p class="lead"${A('fade', 600)}>${fmt(sl.text)}</p>` : '') + list(sl.bullets, 'points', anim(ba, 'rise'), 800) + `</div>`;
      break;
    }
    case 'tom':
      body = '';
      break;
    case 'båge': {
      const uid = 'u' + hash((sl.id || '') + i + L);
      cls = 'bana-bage ' + uid;
      const n = plain(title).length;
      const size = n <= 18 ? 't-s' : n <= 40 ? 't-m' : 't-l';
      const arc = R => `M 0 ${1080 - R} A ${R} ${R} 0 0 1 ${R} 1080`;
      const kick = sl.caption ? esc(plain(sl.caption)) : '';
      const band = kick ? Array(5).fill(kick).join(' · ') : '';
      body = `<svg class="bg-arcs" viewBox="0 0 1920 1080" aria-hidden="true"><defs><path id="${uid}-k" d="${arc(1420)}"/></defs>
        <path class="a1" d="${arc(1180)}" pathLength="1"${A('draw', 100, ' data-duration="1800"')}/>
        <path class="a2" d="${arc(1270)}" pathLength="1"${A('draw', 350, ' data-duration="2000"')}/>
        <path class="a4" d="${arc(1600)}"/>
        ${band ? `<text class="kt"><textPath href="#${uid}-k" startOffset="3%"${A('glide', 500, ' data-from="40"')}>${band}</textPath></text>` : ''}
      </svg>
      <div class="planet" style="offset-path:path('${arc(1270)}');offset-distance:64%"${A('travel', 700, ' data-from="12%" data-duration="2200"')}></div>` +
        (sl.number ? `<div class="bg-num" aria-hidden="true"${A('fade', 900, ' data-duration="1600"')}>${esc(sl.number)}</div>` : '') +
        `<div class="bg-text"><h1 class="bg-title ${size}"${title ? tid(title) : ''}${A(tA('mask'), 500)}>${fmt(title || 'Rubrik')}</h1>` +
        (sl.text ? `<p class="bg-lead"${A(anim(ba, 'rise'), 1000)}>${fmt(sl.text)}</p>` : '') + `</div>`;
      break;
    }
    case 'omlopp': {
      const uid = 'u' + hash((sl.id || '') + i + L);
      cls = 'bana-omlopp ' + uid;
      /* Hela banan syns nedtonad från start. Varje klick drar en eker från kärnan till nästa del,
         tänder den och visar dess förklaring; tidigare delar ligger kvar dämpade. Har delen en bild
         (tredje fältet) visas den i kärnan. Sista klicket tänder alla delar runt kärnan. */
      const its = lines(sl.items).slice(0, 6).map(t => { const p = t.split('|').map(x => x.trim()); const pic = p.length > 2 && IMG_REF.test(p[p.length - 1]) ? p.pop() : ''; return { h: p[0] || '', t: p.slice(1).join(' | '), pic }; });
      const n = Math.max(1, its.length), cx = 960, cy = 600, rx = 480, ry = 270;
      const P = t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
      const ell = `M ${cx + rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx - rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx + rx} ${cy}`;
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      const pics = its.some(o => o.pic) || !!sl.image, R = pics ? 210 : 180;
      let spokes = '';
      const nodes = its.map((o, j) => {
        const t = -Math.PI / 2 + j * 2 * Math.PI / n;
        const [x, y] = P(t);
        const c = Math.cos(t), sn = Math.sin(t);
        const side = c > .35 ? 'r' : c < -.35 ? 'l' : sn < 0 ? 't' : 'b';
        const d = Math.hypot(x - cx, y - cy) || 1, ux = (x - cx) / d, uy = (y - cy) / d;
        spokes += `<line class="om-spoke"${T(j)} x1="${(cx + ux * (R + 34)).toFixed(1)}" y1="${(cy + uy * (R + 34)).toFixed(1)}" x2="${(x - ux * 30).toFixed(1)}" y2="${(y - uy * 30).toFixed(1)}" pathLength="1"/>`;
        const frames = []; for (let q = 0; q <= 18; q++) { const tt = t - 1.4 * (1 - q / 18); const [px, py] = P(tt); frames.push([Math.round(px - x), Math.round(py - y)]); }
        return `<div class="om-node s-${side}"${T(j)} style="left:${Math.round(x)}px;top:${Math.round(y)}px"${A('orbit', 500 + j * 180)} data-path="${frames.map(f => f.join(',')).join(' ')}"><i></i><div class="om-lab">${o.h ? `<b>${fmt(o.h)}</b>` : ''}${o.t ? `<span>${fmt(o.t)}</span>` : ''}</div></div>`;
      }).join('');
      const alt = o => esc(plain(o.h) || plain(title) || 'Bild');
      const core = pics ? `<div class="om-pics" aria-hidden="true">${sl.image ? `<img class="om-pic om-base" src="${esc(img(sl.image))}" alt="">` : ''}` +
        its.map((o, j) => o.pic ? `<img class="om-pic"${T(j)} src="${esc(img(o.pic))}" alt="${alt(o)}">` : '').join('') + `</div>` : '';
      let cues = '';
      if (steps) {
        its.forEach((o, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker om-k"${A('fade')}>${fmt(sl.caption)}</p>` : '') +
        (sl.text ? `<p class="om-lead"${A('fade', 400)}>${fmt(sl.text)}</p>` : '') +
        `<svg class="om-svg" viewBox="0 0 1920 1080" aria-hidden="true"><ellipse class="o2" cx="${cx}" cy="${cy}" rx="${rx + 150}" ry="${ry + 110}"/><path class="o1" d="${ell}" pathLength="1"${A('draw', 150, ' data-duration="1800"')}/>${spokes}</svg>` +
        `<div class="om-core${pics ? ' has-pic' : ''}"${A('zoom', 200)}><span class="om-ring" aria-hidden="true"></span>${core}<h2${title ? tid(title) : ''}>${fmt(title || 'Begrepp')}</h2></div>` + nodes + cues;
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'gradskiva': {
      const uid = 'u' + hash((sl.id || '') + i + L);
      cls = 'bana-gs ' + uid;
      const its = lines(sl.items).slice(0, 8).map(t => { const p = t.split('|'); return { h: p[0].trim(), t: p.slice(1).join('|').trim() }; });
      const n = Math.max(1, its.length), cx = 960, cy = 930, r = 560;
      const ang = j => n === 1 ? 90 : 180 - j * 180 / (n - 1);
      let ticks = '';
      for (let d = 0; d <= 180; d += 3) { const a = d * Math.PI / 180, l = d % 15 === 0 ? 34 : 16; ticks += `M${(cx + (r + 8) * Math.cos(a)).toFixed(1)} ${(cy - (r + 8) * Math.sin(a)).toFixed(1)}L${(cx + (r + 8 + l) * Math.cos(a)).toFixed(1)} ${(cy - (r + 8 + l) * Math.sin(a)).toFixed(1)}`; }
      const arcD = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
      let css = '';
      const labs = its.map((o, j) => {
        const d = ang(j), a = d * Math.PI / 180, x = cx + (r + 96) * Math.cos(a), y = cy - (r + 96) * Math.sin(a);
        const al = Math.cos(a) < -.25 ? 'r' : Math.cos(a) > .25 ? 'l' : 'c';
        const off = (100 - (180 - d) / 180 * 100).toFixed(2);
        const sel = `.${uid}:has(.gs-l.k${j}.in)`;
        css += `${sel} .gs-needle{transform:rotate(${-d}deg)}${sel} .gs-prog{stroke-dashoffset:${off}}${sel} .gs-d:not(.k${j}){opacity:0;transform:translateY(16px)}${sel} .gs-d.k${j}{opacity:1;transform:none}${sel} .gs-l.k${j} b{color:var(--accent)}`;
        return `<div class="gs-l k${j} a-${al}" style="left:${Math.round(x)}px;top:${Math.round(y)}px"${steps ? st('fade') : ''}><b>${fmt(o.h)}</b></div>`;
      }).join('');
      const last = n - 1, dl = ang(last);
      css += `.scen.static .${uid} .gs-needle{transform:rotate(${-dl}deg)}.scen.static .${uid} .gs-prog{stroke-dashoffset:${(100 - (180 - dl) / 180 * 100).toFixed(2)}}.scen.static .${uid} .gs-d.k${last}{opacity:1;transform:none}`;
      if (!steps) css += `.${uid} .gs-needle{transform:rotate(${-dl}deg)}.${uid} .gs-prog{stroke-dashoffset:${(100 - (180 - dl) / 180 * 100).toFixed(2)}}.${uid} .gs-d.k${last}{opacity:1;transform:none}`;
      body = `<style>${css}</style>` + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<svg class="gs-svg" viewBox="0 0 1920 1080" aria-hidden="true"><path class="gs-ticks" d="${ticks}"${A('fade', 300, ' data-duration="1400"')}/><path class="gs-base" d="${arcD}" pathLength="1"${A('draw', 150, ' data-duration="1600"')}/><path class="gs-prog" d="${arcD}" pathLength="100"/></svg>` +
        `<div class="gs-needle" style="left:${cx}px;top:${cy}px;width:${r - 40}px"${A('fade', 600)}></div><div class="gs-hub" style="left:${cx}px;top:${cy}px"></div>` + labs +
        `<div class="gs-ds" style="left:${cx}px;top:${cy - 250}px">${its.map((o, j) => `<p class="gs-d k${j}">${fmt(o.t)}</p>`).join('')}</div>`;
      break;
    }
    case 'graf': {
      /* Noder och kanter i fast geometri. Fokus: noder, kanter, vikter, en nod, en kant (A - B)
         eller en väg (A > B > C) som ritas i färdriktningen. */
      const G2 = parseGraf(sl.items), focus = gtFocusLines(sl.items);
      const hasPan = !!(focus.some(f => f.head || f.text) || plain(sl.text || '') || plain(sl.conclusion || ''));
      const AX = hasPan ? 760 : 200, AY = 300, AW = hasPan ? 1000 : 1520, AH = 640;
      const px = n => [AX + n.x / 100 * AW, AY + n.y / 100 * AH];
      const cx = G2.nodes.reduce((s, n) => s + n.x, 0) / (G2.nodes.length || 1), cy = G2.nodes.reduce((s, n) => s + n.y, 0) / (G2.nodes.length || 1);
      const inN = {}, inE = {}, inW = {}, extra = {};
      const find = name => G2.byKey[gtKey(name)];
      const edgeOf = (a, b) => G2.edges.find(e => (e.a === a && e.b === b) || (!e.dir && e.a === b && e.b === a) || (e.dir && e.a === b && e.b === a));
      const routes = [];
      focus.forEach((f, j) => {
        const t = gtKey(f.target);
        if (t === 'noder' || t === 'alla noder') G2.nodes.forEach(n => gtAdd(inN, n.i, j));
        else if (t === 'kanter' || t === 'alla kanter') G2.edges.forEach(e => gtAdd(inE, e.i, j));
        else if (t === 'vikter') G2.edges.forEach(e => { gtAdd(inE, e.i, j); gtAdd(inW, e.i, j); });
        else if (/\s(>|->|→)\s/.test(f.target)) {
          const ns = f.target.split(/\s+(?:->|>|→)\s+/).map(find).filter(Boolean);
          if (ns.length < 2) return;
          ns.forEach(n => gtAdd(inN, n.i, j));
          let sum = 0, numeric = true;
          for (let q = 1; q < ns.length; q++) {
            const e = edgeOf(ns[q - 1], ns[q]);
            if (e) { gtAdd(inW, e.i, j); const v = parseFloat(String(e.w).replace(',', '.')); if (Number.isFinite(v)) sum += v; else numeric = false; } else numeric = false;
          }
          if (numeric && ns.length > 2) extra[j] = `<p class="gt-sum"><span>Summa längs vägen</span><b>${+sum.toFixed(2)}</b></p>`;
          routes.push({ j, ns });
        } else if (/\s(-|–|—)\s/.test(f.target)) {
          const p = f.target.split(/\s+[-–—]\s+/).map(find);
          const e = p[0] && p[1] && edgeOf(p[0], p[1]);
          if (e) { gtAdd(inE, e.i, j); gtAdd(inW, e.i, j); gtAdd(inN, e.a.i, j); gtAdd(inN, e.b.i, j); }
        } else {
          const n = find(f.target);
          if (n) { gtAdd(inN, n.i, j); G2.edges.forEach(e => { if (e.a === n || e.b === n) gtAdd(inE, e.i, j); }); }
        }
      });
      const R = 15, trim = (a, b, d) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L]; };
      let edges = '', weights = '', chev = '';
      G2.edges.forEach(e => {
        const A0 = px(e.a), B0 = px(e.b), a = trim(A0, B0, R + 6), b = trim(B0, A0, R + 6);
        edges += `<line class="gr-edge"${gtIn(inE[e.i])} x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
        const ang = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]) * 180 / Math.PI;
        if (e.dir) { const m = [A0[0] + (B0[0] - A0[0]) * .56, A0[1] + (B0[1] - A0[1]) * .56]; chev += `<path class="gr-chev"${gtIn(inE[e.i])} d="M-9 -11 L5 0 L-9 11" transform="translate(${m[0].toFixed(1)} ${m[1].toFixed(1)}) rotate(${ang.toFixed(1)})"/>`; }
        if (e.w) { const m = [(A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2]; weights += `<span class="gr-w"${gtIn(inW[e.i] || inE[e.i])} style="left:${Math.round(m[0])}px;top:${Math.round(m[1])}px">${fmt(e.w)}</span>`; }
      });
      const route = routes.map(r => {
        const pts = r.ns.map(px), d = pts.map((p, q) => {
          const pp = q === 0 ? trim(p, pts[1], R + 6) : q === pts.length - 1 ? trim(p, pts[q - 1], R + 6) : p;
          return (q ? 'L' : 'M') + pp[0].toFixed(1) + ' ' + pp[1].toFixed(1);
        }).join(' ');
        let len = 0; for (let q = 1; q < pts.length; q++) len += Math.hypot(pts[q][0] - pts[q - 1][0], pts[q][1] - pts[q - 1][1]);
        return `<path class="gt-route" data-dramaturgy-in="${r.j}" d="${d}" pathLength="1" style="--dur:${Math.round(Math.max(900, Math.min(2600, 500 + len * 1.4)))}ms"/>`;
      }).join('');
      const svgNodes = G2.nodes.map(n => { const [x, y] = px(n); return `<g class="gr-node"${gtIn(inN[n.i])} transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="halo" r="34"/><circle class="mk" r="${R}"/></g>`; }).join('');
      const size = G2.nodes.length <= 6 ? 34 : G2.nodes.length <= 9 ? 28 : 23;
      const labs = G2.nodes.map(n => {
        const [x, y] = px(n), dx = n.x - cx, dy = n.y - cy;
        const side = Math.abs(dx) * .8 > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 't' : 'b');
        return `<span class="gr-lab side-${side}"${gtIn(inN[n.i])} style="left:${Math.round(x)}px;top:${Math.round(y)}px;--gs:${size}px">${fmt(n.name)}</span>`;
      }).join('');
      let cues = '';
      if (steps) {
        focus.forEach((f, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="gt-stage"${A(anim(ba, 'fade'), 150)}><svg class="gt-svg" viewBox="0 0 1920 1080" aria-hidden="true">${edges}${chev}${route}${svgNodes}</svg>${weights}${labs}</div>` +
        (hasPan ? gtPanel(sl.text, focus, sl.conclusion, extra, 144, 320, 560) : '') + cues;
      if (plain(title).length > 44) cls = 'gt-long';
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'tidsresa': {
      const TD = trDeck(deck);
      const si = deck && deck.slides ? Math.max(0, deck.slides.indexOf(sl)) : i;
      const own = TD.per[si] || trItems(sl.items);
      const ST = own.steps, ns = ST.length;
      const uid = 'u' + hash((sl.id || '') + i + L);
      const lastJ = Math.max(0, ns - 1);
      /* läge per steg: hur långt linjen har ritats, och vilka händelser som lyser */
      const litFrom = e => (e.si < si ? 0 : e.si === si ? e.j : Infinity);
      const nowAt = j => TD.E.reduce((m, e) => (litFrom(e) <= j ? Math.max(m, e.x) : m), TR_X0);
      const prevNow = () => {
        for (let q = si - 1; q >= 0; q--) {
          if (!TD.per[q]) continue;
          const lim = Math.max(0, TD.per[q].steps.length - 1);
          return TD.E.reduce((m, e) => ((e.si < q || (e.si === q && e.j <= lim)) ? Math.max(m, e.x) : m), TR_X0);
        }
        return TR_X0;
      };
      const over = !ns, anyLit = TD.E.some(e => e.si < si), hero = over && !anyLit;
      const kSteps = over ? (anyLit ? 1 : 0) : ns;
      const sel = j => {
        let x = `.scen:not(.static) .slide.${uid}`;
        if (j > 0) x += `:has(.tr-k.k${j}.in)`;
        if (j < kSteps - 1) x += `:not(:has(.tr-k.k${j + 1}.in))`;
        return x;
      };
      const stat = `.scen.static .slide.${uid}`;
      let css = '';
      /* tända noder: kumulativt per steg */
      const litSel = [];
      for (let j = 0; j <= lastJ; j++) litSel.push(j === 0 ? `.slide.${uid} .lf0` : `.slide.${uid}:has(.tr-k.k${j}.in) .lf${j}`, `${stat} .lf${j}`);
      css += `${litSel.join(',')}{--lit:1}`;
      if (!over) {
        for (let j = 0; j < ns; j++) {
          css += `${sel(j)}{--now:${Math.round(nowAt(j))}px}${sel(j)} .c${j}{--cur:1}${sel(j)} .tr-card.c${j}{opacity:1;transform:none}`;
          css += `.scen:not(.static) .slide.active.${uid}${sel(j).replace(`.scen:not(.static) .slide.${uid}`, '')} .tr-node.c${j}.lf${j} .tr-ic{animation:tr-wake 1.3s cubic-bezier(.2,.8,.2,1) ${j === 0 ? '.45s' : '0s'} both}`;
        }
        css += `${stat}{--now:${Math.round(nowAt(lastJ))}px}${stat} .c${lastJ}{--cur:1}${stat} .tr-card.c${lastJ}{opacity:1;transform:none}`;
        css += `${sel(lastJ)} .tr-end,${stat} .tr-end{opacity:1;transform:none}`;
      } else css += `.slide.${uid}{--now:${Math.round(nowAt(0))}px}` + (kSteps ? `.slide.${uid}:has(.tr-k.k1.in) .tr-band,${stat} .tr-band{--names:1}` : '');
      const p0 = Math.round(prevNow()), n0 = Math.round(over ? nowAt(0) : nowAt(0));
      if (p0 !== n0) css += `@keyframes tp${uid}{from{width:${Math.max(0, p0 - TR_X0)}px}}.scen:not(.static) .slide.active.${uid} .tr-prog{animation:tp${uid} 1.5s cubic-bezier(.45,0,.2,1) .25s backwards}`;

      /* linjen */
      const stepOf = key => ST.reduce((a, o, j) => (o.key === key ? a.concat(j) : a), []);
      const nodes = TD.E.map(e => {
        const lf = litFrom(e), cur = stepOf(e.key);
        const cls = ['tr-node', 'n' + e.k, e.icon ? '' : 'tr-minor', Number.isFinite(lf) ? 'lf' + Math.min(lf, lastJ) : '', ...cur.map(j => 'c' + j), (e.si === si && e.j === 0) ? 'tr-new' : '', e.k % 2 ? 'tr-odd' : ''].filter(Boolean).join(' ');
        return `<div class="${cls}" style="left:${Math.round(e.x)}px">` + (e.icon ? `<img class="tr-ic" src="${esc(img(e.icon))}" alt="">` : `<i class="tr-dot"></i>`) +
          `<b class="tr-yr">${fmt(e.when.label)}</b><span class="tr-nm">${fmt(e.name)}</span></div>`;
      }).join('');
      const pers = TD.P.map((pp, q) => {
        const lf = litFrom(pp), cur = stepOf(pp.key);
        const c = ['tr-per', 'l' + pp.lane, Number.isFinite(lf) ? 'lf' + Math.min(lf, lastJ) : '', ...cur.map(j => 'c' + j)].filter(Boolean).join(' ');
        return pp.segs.map(([a, b], z) => `<div class="${c}" style="left:${Math.round(a)}px;width:${Math.max(24, Math.round(b - a))}px">${z === 0 ? `<span>${pp.icon ? `<img src="${esc(img(pp.icon))}" alt="">` : ''}${fmt(pp.name)}</span>` : ''}</div>` +
          `<div class="tr-tint ${cur.map(j => 'c' + j).join(' ')}" style="left:${Math.round(a)}px;width:${Math.max(24, Math.round(b - a))}px"></div>`).join('');
      }).join('');
      const spans = own.spans.map(sp => sp.when.ranges.map(r => { const a = TD.yx(r.a), b = TD.yx(r.b == null ? r.a : r.b); return `<div class="tr-span" style="left:${Math.round(a)}px;width:${Math.max(24, Math.round(b - a))}px"><span>${fmt(sp.when.label)}${sp.name ? ' · ' + fmt(sp.name) : ''}</span></div>`; }).join('')).join('');
      const band = `<div class="tr-band" data-id="tr-band"><div class="tr-track"><i class="tr-rail"></i><i class="tr-prog"></i></div>${spans}${pers}${nodes}</div>`;

      /* korten */
      const cards = ST.map((o, j) => {
        const pic = o.pic ? `<figure class="tr-pic"><img src="${esc(img(o.pic))}" alt=""></figure>` : '';
        const when = o.kind === 'point' ? '' : `<p class="tr-when${o.kind === 'period' ? ' tr-pwhen' : ''}">${fmt(o.when.label)}</p>`;
        return `<div class="tr-card c${j}${pic ? '' : ' nopic'} tr-${o.kind}"><div class="tr-copy">${when}<h3 class="tr-name">${fmt(o.name)}</h3>` +
          (o.text ? `<p class="tr-text">${fmt(o.text)}</p>` : '') + (o.pts.length ? `<ul class="tr-pts">${o.pts.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : '') + `</div>${pic}</div>`;
      }).join('');
      let marks = '';
      for (let j = 1; j < (over ? kSteps + 1 : ns); j++) marks += `<i class="tr-k k${j}"${steps ? st('none') : ''} aria-hidden="true"></i>`;
      if (hero) {
        body = `<style>${css}</style><div class="tr-hero">${sl.caption ? `<p class="kicker"${A('fade', 200)}>${fmt(sl.caption)}</p>` : ''}<h1${title ? tid(title) : ''}${A(tA('words'), 300)}>${fmt(title || 'Tidsresa')}</h1>` +
          (sl.text ? `<p class="lead"${A('fade', 900)}>${fmt(sl.text)}</p>` : '') + (sl.conclusion ? `<p class="tr-years"${A('fade', 1300)}>${fmt(sl.conclusion)}</p>` : '') + `</div>${band}${marks}`;
      } else {
        body = `<style>${css}</style>` + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
          (sl.text ? `<p class="lead tr-lead"${A('fade', 250)}>${fmt(sl.text)}</p>` : '') +
          (over ? (sl.conclusion ? `<p class="tr-overend"${A('fade', 600)}>${fmt(sl.conclusion)}</p>` : '') :
            `<div class="tr-cards${sl.text ? ' tr-low' : ''}">${cards}</div>` + (sl.conclusion ? `<p class="tr-end">${fmt(sl.conclusion)}</p>` : '')) + band + marks;
      }
      cls = uid + (hero ? ' tr-mode-hero' : over ? ' tr-mode-over' : '');
      break;
    }
    case 'trad': {
      /* Ett träd ur indragen lista. "svar: nod" ger grenen en etikett.
         Fokus: rot, löv, föräldrar, grenar, nivå N, barn X, en nod, eller väg a > b (svar eller nod i tur och ordning).
         "steg a > b" följer samma väg en gren per klick. Med en bild visas fallet först vid roten. */
      const T2 = parseTrad(sl.items), focus = [];
      gtFocusLines(sl.items).forEach(f => {
        const m = f.target.match(/^\s*steg\s+(.+)$/i);
        if (!m) { focus.push(f); return; }
        const toks = m[1].split(/\s+(?:->|>|→)\s+/).map(x => x.trim()).filter(Boolean);
        const n = toks.length + (f.img ? 1 : 0), first = focus.length, ids = Array.from({ length: n }, (_, k) => first + k);
        for (let k = 0; k < n; k++) { const upto = f.img ? k : k + 1; focus.push({ ...f, target: upto ? 'väg ' + toks.slice(0, upto).join(' > ') : 'rot', grp: first, ids, step: k }); }
      });
      const hasPan = !!(focus.some(f => f.head || f.text) || plain(sl.text || '') || plain(sl.conclusion || ''));
      const AX = hasPan ? 740 : 180, AW = hasPan ? 1060 : 1560, AY = 300, AH = 620;
      const N = Math.max(1, T2.leaves), Lv = Math.max(1, T2.levels);
      const slotW = AW / N;
      const round = T2.all.length && T2.all.every(n => plain(n.label).length <= 3);
      const fs = round ? 40 : N <= 3 ? 36 : N <= 5 ? 30 : N <= 7 ? 25 : 21;
      const P = n => [AX + (n.slot + .5) * slotW, Lv === 1 ? AY + AH / 2 : AY + n.depth * AH / (Lv - 1)];
      const hb = round ? 44 : fs * .72 + 12;
      const inN = {}, inE = {}, extra = {}, routes = [], orders = [];
      const leaves = T2.all.filter(n => !n.kids.length);
      const byLabel = t => T2.all.filter(n => gtKey(n.label) === t);
      const pathTo = n => { const p = []; while (n) { p.unshift(n); n = n.parent; } return p; };
      focus.forEach((f, j) => {
        const t = gtKey(f.target);
        let m;
        if ((m = t.match(/^ordning(?:\s+(.*))?$/))) {
          /* Ordningen: bfs (nivå för nivå, standard), dfs (djupet först, vänster gren först) eller egna noder. */
          const noLine = /\butan\s+linjer?\b/.test(m[1] || ''), how = ((m[1] || '').replace(/,?\s*utan\s+linjer?\b/, '').trim() || 'bfs'); let seq;
          if (/^(bfs|bredd)/.test(how)) seq = [...T2.all].sort((a, b) => a.depth - b.depth || a.slot - b.slot);
          else if (/^(dfs|djup)/.test(how)) { seq = []; const walk = n => { seq.push(n); n.kids.forEach(walk); }; T2.roots.forEach(walk); }
          else seq = how.split(/\s*(?:,|>|→|\s)\s*/).filter(Boolean).map(x => byLabel(x)[0]).filter(Boolean);
          seq.forEach(n => gtAdd(inN, n.i, j));
          if (seq.length) orders.push({ j, seq, noLine });
        }
        else if (t === 'rot') T2.roots.forEach(n => gtAdd(inN, n.i, j));
        else if (t === 'löv' || t === 'lövnoder') leaves.forEach(n => gtAdd(inN, n.i, j));
        else if (/^(föräldrar|föräldranoder|frågor|inre noder)$/.test(t)) T2.all.filter(n => n.kids.length).forEach(n => gtAdd(inN, n.i, j));
        else if (/^(grenar|kanter|svar)$/.test(t)) T2.all.filter(n => n.parent).forEach(n => gtAdd(inE, n.i, j));
        else if ((m = t.match(/^nivå\s+(\d+)$/))) T2.all.filter(n => n.depth === +m[1] - 1).forEach(n => gtAdd(inN, n.i, j));
        else if ((m = t.match(/^barn\s+(.+)$/))) byLabel(m[1]).forEach(p => p.kids.forEach(c => { gtAdd(inN, c.i, j); gtAdd(inE, c.i, j); }));
        else if ((m = f.target.match(/^\s*väg\s+(.+)$/i))) {
          let cur = T2.roots[0]; if (!cur) return;
          const way = [cur];
          m[1].split(/\s+(?:->|>|→)\s+/).map(gtKey).forEach(tok => {
            if (!cur) return;
            const nx = cur.kids.find(c => gtKey(c.edge) === tok) || cur.kids.find(c => gtKey(c.label) === tok);
            if (nx) { way.push(nx); cur = nx; } else cur = null;
          });
          way.forEach(n => gtAdd(inN, n.i, j));
          way.slice(1).forEach(n => gtAdd(inE, n.i, j));
          if (way.length > 1) routes.push({ j, way, img: f.img, f });
        } else byLabel(t).forEach(n => { gtAdd(inN, n.i, j); if (n.parent) gtAdd(inE, n.i, j); });
      });
      const seg = n => { const [x1, y1] = P(n.parent), [x2, y2] = P(n), a = y1 + hb, b = y2 - hb, mid = (a + b) / 2; return { d: `M${x1.toFixed(1)} ${a.toFixed(1)} C${x1.toFixed(1)} ${mid.toFixed(1)} ${x2.toFixed(1)} ${mid.toFixed(1)} ${x2.toFixed(1)} ${b.toFixed(1)}`, m: [(x1 + x2) / 2, mid], len: Math.hypot(x2 - x1, b - a) }; };
      let edges = '', elabs = '';
      T2.all.filter(n => n.parent).forEach(n => {
        const s = seg(n), onRoute = routes.some(r => r.way.includes(n));
        edges += `<path class="tr-edge"${gtIn(inE[n.i])} d="${s.d}"/>`;
        if (n.edge) elabs += `<span class="tr-elab${onRoute ? '' : ''}"${gtIn(inE[n.i])} style="left:${Math.round(s.m[0])}px;top:${Math.round(s.m[1])}px">${fmt(n.edge)}</span>`;
      });
      /* Fortsätter en väg där förra klickets väg slutade står den gemensamma delen kvar och bara resten ritas.
         Ett fall i en stegvis väg börjar där det stannade förra klicket. */
      const routeAt = {};
      routes.forEach(r => { routeAt[r.j] = r; });
      routes.forEach(r => {
        const pr = routeAt[r.j - 1], pf = focus[r.j - 1];
        r.cp = 1;
        if (pr) while (r.cp < r.way.length - 1 && r.cp < pr.way.length && pr.way[r.cp] === r.way[r.cp]) r.cp++;
        r.chain = !!(r.f.ids && pf && pf.grp === r.f.grp);
        r.p = r.chain && pr ? r.cp : 1;
        r.lead = r.chain && r.f.img ? 320 : 0;
      });
      const route = routes.map(r => {
        let done = '', d = '', len = 0;
        r.way.slice(1).forEach((n, q) => { const s = seg(n); if (q + 1 < r.cp) done += (done ? ' ' : '') + s.d; else { d += (d ? ' ' : '') + s.d; len += s.len; } });
        r.dur = Math.round(Math.max(r.cp > 1 ? 700 : 900, Math.min(2800, 500 + len * 1.5)));
        return (done ? `<path class="gt-route gt-done" data-dramaturgy-in="${r.j}" d="${done}" pathLength="1"/>` : '') +
          `<path class="gt-route" data-dramaturgy-in="${r.j}" d="${d}" pathLength="1" style="--dur:${r.dur}ms;--del:${150 + r.lead}ms"/>`;
      }).join('');
      /* Ett fall med bild vandrar längs vägen i takt med att linjen ritas: frågorna tänds när fallet
         passerar, och lövet och svaret i sidokolumnen när det kommer fram. Fallet stannar strax ovanför noden.
         I en stegvis väg står fallet först ovanför roten och går sedan en gren per klick. */
      const uid = 'u' + hash((sl.id || '') + i + L);
      const pics = {};
      let caseCss = '', caseHtml = '';
      const easeInv = f => { let lo = 0, hi = 1; for (let q = 0; q < 30; q++) { const u = (lo + hi) / 2; (3 * u * u - 2 * u * u * u < f ? lo = u : hi = u); } const u = (lo + hi) / 2; return 3 * (1 - u) * (1 - u) * u * .45 + 3 * (1 - u) * u * u * .2 + u * u * u; };
      const R = 46, pre = j => `.scen .slide.${uid}[data-dramaturgy-state="focus"][data-dramaturgy-focus="${j}"]`;
      const curve = n => { const [x1, y1] = P(n.parent), [x2, y2] = P(n), a = y1 + hb, b = y2 - hb, mid = (a + b) / 2, pts = [];
        for (let q = 0; q <= 16; q++) { const u = q / 16, w = 1 - u; pts.push([x1 * (w * w * w + 3 * w * w * u) + x2 * (3 * w * u * u + u * u * u), a * w * w * w + 3 * mid * w * w * u + 3 * mid * w * u * u + b * u * u * u]); }
        return pts; };
      const plen = pts => pts.slice(1).reduce((m, pt, q) => m + Math.hypot(pt[0] - pts[q][0], pt[1] - pts[q][1]), 0);
      /* Var fallet vilar vid noden n: ovanför roten, annars bredvid noden på den sida grenen inte kommer ifrån,
         så att varken frågan eller grenens svar täcks. Bredden uppskattas ur texten och nodens maxbredd. */
      const nodeHalf = n => Math.min(Math.max(120, slotW - 18), plain(n.label).length * fs * .56 + 28) / 2;
      const restAt = n => {
        const [x, y] = P(n);
        if (!n.parent) return [x, y - hb - R - 8];
        const side = P(n.parent)[0] > x ? -1 : 1;
        return [x + side * (nodeHalf(n) + R + 14), y];
      };
      /* punkten på grenen in till n där fallet viker av mot sin viloplats */
      const stopOn = n => R + 12;
      focus.forEach((f, j) => {
        if (!f.img || !f.ids || f.grp !== j || !T2.roots[0]) return;
        const [x, y] = restAt(T2.roots[0]);
        caseHtml += `<img class="tr-case g${j}" src="${esc(img(f.img))}" alt="" aria-hidden="true" style="left:${Math.round(x)}px;top:${Math.round(y)}px">`;
        pics[j] = { html: `<img class="gt-case" src="${esc(img(f.img))}" alt="">`, arr: 0 };
        caseCss += `${pre(j)} .tr-case.g${j}{opacity:1}${pre(j)} .tr-node.n${T2.roots[0].i}{animation:tr-visit .35s ease 150ms both}`;
      });
      routes.filter(r => r.img).forEach(r => {
        const tok = r.f.ids ? 'g' + r.f.grp : 'c' + r.j, fresh = r.way.slice(r.p), segs = fresh.map(n => ({ n, pts: curve(n) }));
        segs.forEach(sg => { sg.len = plen(sg.pts); });
        const tot = segs.reduce((m, sg) => m + sg.len, 0), stop = Math.max(0, tot - stopOn()), keys = [], arrive = {};
        if (r.chain) {
          const from = r.way[r.p - 1], [x, y] = P(from), [rx, ry] = restAt(from);
          keys.push([rx, ry, 0], [x, y + hb, r.lead]);
        }
        let acc = 0;
        segs.forEach((sg, q) => {
          let sAt = acc;
          sg.pts.forEach((pt, k) => {
            if (k) sAt += Math.hypot(pt[0] - sg.pts[k - 1][0], pt[1] - sg.pts[k - 1][1]);
            if (sAt <= stop || (!keys.length && !k)) keys.push([pt[0], pt[1], r.lead + easeInv(Math.min(1, sAt / (tot || 1))) * r.dur]);
          });
          acc += sg.len;
          if (q < segs.length - 1) arrive[sg.n.i] = Math.round(r.lead + easeInv(Math.min(1, acc / (tot || 1))) * r.dur) + 150;
        });
        const end = r.way[r.way.length - 1], [ex, ey] = restAt(end);
        keys.push([ex, ey, keys[keys.length - 1][2] + 260]);
        const T = Math.max(1, Math.round(keys[keys.length - 1][2]));
        arrive[end.i] = T + 150;
        const kf = keys.map(([x, y, t], q) => `${Math.min(100, t / T * 100 + q * .001).toFixed(3)}%{left:${Math.round(x)}px;top:${Math.round(y)}px}`).join('');
        caseCss += `@keyframes cs${uid}${r.j}{${kf}}${pre(r.j)} .tr-case.${tok}{opacity:1;animation:cs${uid}${r.j} ${T}ms linear 150ms both}` +
          (r.chain ? '' : `${pre(r.j)} .tr-node.n${r.way[0].i}{animation:tr-visit .35s ease 150ms both}`) +
          fresh.slice(0, -1).map(n => `${pre(r.j)} .tr-node.n${n.i}{animation:tr-visit .35s ease ${arrive[n.i]}ms both}`).join('') +
          `${pre(r.j)} .tr-node.n${end.i}{animation:${end.kids.length ? 'tr-visit .35s' : 'tr-arrive .6s'} ease ${arrive[end.i]}ms both}`;
        if (!r.f.ids) {
          caseHtml += `<img class="tr-case ${tok}" src="${esc(img(r.img))}" alt="" aria-hidden="true" style="left:${Math.round(keys[0][0])}px;top:${Math.round(keys[0][1])}px">`;
          pics[r.j] = { html: `<img class="gt-case" src="${esc(img(r.img))}" alt="">`, arr: arrive[end.i] };
        } else if (r.j === r.f.ids[r.f.ids.length - 1] && pics[r.f.grp]) pics[r.f.grp].arr = arrive[end.i];
      });
      const nodes = T2.all.map(n => {
        const [x, y] = P(n), kind = n.kids.length ? (n.parent ? 'tr-inner' : 'tr-root') : 'tr-leaf';
        return `<span class="tr-node ${kind}${round ? ' tr-round' : ''} n${n.i}"${gtIn(inN[n.i])} style="left:${Math.round(x)}px;top:${Math.round(y)}px;--ts:${fs}px;max-width:${Math.round(Math.max(120, slotW - 18))}px">${fmt(n.label)}</span>`;
      }).join('');
      /* Ordningen visas i bild: en ring glider från nod till nod, och varje nod tänds när ringen kommer
         och får sitt nummer. Numren står kvar när helheten visas. */
      let ordCss = '', ordSvg = '', ordHtml = '';
      orders.forEach(({ j, seq, noLine }) => {
        const hop = seq.length > 10 ? 360 : 460, pts = seq.map(P), dur = Math.max(1, seq.length - 1) * hop, rr = hb + 6, pre = `.${uid}[data-dramaturgy-focus="${j}"]`;
        seq.forEach((n, q) => {
          const [x, y] = pts[q], d = q * hop;
          ordCss += `${pre} .tr-node.n${n.i}{animation:${round ? 'tr-visit-round' : 'tr-visit'} .35s ease ${d}ms both}`;
          ordHtml += `<span class="tr-ord fin" data-dramaturgy-in="${j}" style="left:${Math.round(x + hb * .74)}px;top:${Math.round(y - hb * .74)}px;--d:${d}ms">${q + 1}</span>`;
          if (q && !noLine) {
            const [x0, y0] = pts[q - 1], L2 = Math.hypot(x - x0, y - y0) || 1, ux = (x - x0) / L2, uy = (y - y0) / L2;
            ordSvg += `<path class="tr-step${seq[q - 1].depth === n.depth ? '' : ' jump'}" data-dramaturgy-in="${j}" d="M${(x0 + ux * rr).toFixed(1)} ${(y0 + uy * rr).toFixed(1)} L${(x - ux * rr).toFixed(1)} ${(y - uy * rr).toFixed(1)}" pathLength="1" style="--d:${d - hop}ms;--h:${hop}ms"/>`;
          }
        });
        const kf = pts.map(([x, y], q) => `${(q / Math.max(1, seq.length - 1) * 100).toFixed(3)}%{left:${Math.round(x)}px;top:${Math.round(y)}px}`).join('');
        ordCss += `@keyframes kf${uid}${j}{${kf}}.scen .slide${pre} .tr-cur.o${j}{opacity:1;animation:kf${uid}${j} ${dur}ms cubic-bezier(.65,0,.35,1) forwards}`;
        ordHtml += `<span class="tr-cur o${j}" style="left:${Math.round(pts[0][0])}px;top:${Math.round(pts[0][1])}px;--r:${Math.round(hb * 2 + 24)}px" aria-hidden="true"></span>`;
      });
      let cues = '';
      if (steps) {
        focus.forEach((f, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (ordCss || caseCss ? `<style>${ordCss}${caseCss}</style>` : '') + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="gt-stage"${A(anim(ba, 'fade'), 150)}><svg class="gt-svg" viewBox="0 0 1920 1080" aria-hidden="true">${edges}${route}</svg>${caseHtml}${elabs}${nodes}${ordHtml}</div>` +
        (hasPan ? gtPanel(sl.text, focus, sl.conclusion, extra, 144, 320, 540, pics) : '') + cues;
      cls = (orders.length || caseCss ? uid : '') + (plain(title).length > 44 ? ' gt-long' : '');
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'rad': case 'rutor': case 'remsor': case 'mosaik': case 'karna': {
      /* Fokusvandring: en fast uppsättning rutor. Allt syns från början, en fokusram glider
         från ruta till ruta, tidigare rutor ligger kvar nedtonade och sista klicket tänder alla.
         Geometrin ändras aldrig mellan klick. */
      const its = lines(sl.items).slice(0, L === 'remsor' ? 5 : L === 'karna' ? 4 : 6).map(t => { const p = t.split('|'); return { h: p[0].trim(), t: p.slice(1).join('|').trim() }; });
      const n = its.length;
      const X0 = 144, W = 1632, tl = plain(title).length;
      const tLines = Math.max(1, Math.ceil(tl * 30 / W));
      const lead = L === 'karna' ? '' : plain(sl.text || ''), end = plain(sl.conclusion || '');
      const leadLines = Math.max(lead ? Math.ceil(lead.length * 17 / W) : 0, end ? Math.ceil(end.length * 17 / W) : 0);
      const Y0 = 112 + (sl.caption ? 44 : 0) + tLines * 66 + (leadLines ? 20 + leadLines * 46 : 0) + 52;
      const H = Math.max(360, 968 - Y0), G = 28;
      let R = [], order = null, links = '';
      if (L === 'rad') {
        const gap = 0, w = W / n, h = Math.min(H - (sl.flow ? 70 : 0), Math.round(w * 1.4)), y = Y0 + (H - (sl.flow ? 70 : 0) - h) / 2;
        R = its.map((_, j) => [X0 + j * (w + gap), y, w, h]);

      } else if (L === 'rutor') {
        const cols = n <= 2 ? n : n === 4 ? 2 : 3, rows = Math.ceil(n / cols), w = (W - G * (cols - 1)) / cols, h = (H - G * (rows - 1)) / rows;
        R = its.map((_, j) => { const r = Math.floor(j / cols), inRow = r === rows - 1 ? n - r * cols : cols, off = (cols - inRow) * (w + G) / 2; return [X0 + off + (j % cols) * (w + G), Y0 + r * (h + G), w, h]; });
      } else if (L === 'remsor') {
        const g = 18, h = (H - g * (n - 1)) / n;
        R = its.map((_, j) => [X0, Y0 + j * (h + g), W, h]);
      } else if (L === 'mosaik') {
        const bw = Math.round(W * .47), rw = W - bw - G, m = n - 1;
        R = [[X0, Y0, bw, H]];
        if (m === 4) { const w = (rw - G) / 2, h = (H - G) / 2; for (let j = 0; j < 4; j++) R.push([X0 + bw + G + (j % 2) * (w + G), Y0 + Math.floor(j / 2) * (h + G), w, h]); }
        else { const h = (H - G * (m - 1)) / Math.max(1, m); for (let j = 0; j < m; j++) R.push([X0 + bw + G, Y0 + j * (h + G), rw, h]); }
      } else {
        /* Luft mellan kärnan och delarna så att strålen syns som en tydlig linje. */
        const cw = Math.round(W * .26), gap = 150, sw = (W - cw - 2 * gap) / 2, left = Math.ceil(n / 2), right = n - left;
        const col = (k, x) => { const h = (H - G * (k - 1)) / Math.max(1, k); return Array.from({ length: k }, (_, q) => [x, Y0 + q * (h + G), sw, h]); };
        const Lc = col(left, X0), Rc = col(right, X0 + W - sw);
        R = [...Lc, ...Rc];
        order = n === 4 ? [0, 2, 3, 1] : n === 3 ? [0, 2, 1] : [...R.keys()];
        R = order.map(q => R[q]);
        const cx = X0 + sw + gap, ch = Math.min(H, 420), cy = Y0 + (H - ch) / 2;
        R.core = [cx, cy, cw, ch];
        /* Gradienten räknas i scenens koordinater: en helt vågrät stråle har höjden 0,
           och då ritas en gradient i objektets egna koordinater inte alls. */
        let defs = '';
        R.forEach((r, j) => { const fromX = r[0] < cx ? cx : cx + cw, toX = r[0] < cx ? r[0] + r[2] : r[0], y1 = cy + ch / 2, y2 = r[1] + r[3] / 2; const d = `M${fromX} ${y1.toFixed(1)} C${((fromX + toX) / 2).toFixed(1)} ${y1.toFixed(1)} ${((fromX + toX) / 2).toFixed(1)} ${y2.toFixed(1)} ${toX} ${y2.toFixed(1)}`, gid = `fvg${i}-${j}`;
          defs += `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${fromX}" y1="0" x2="${toX}" y2="0"><stop offset="0" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-2)"/></linearGradient>`;
          links += `<path class="fv-link fv-spoke" data-dramaturgy-in="${j}" d="${d}"/><path class="fv-beamline" data-dramaturgy-in="${j}" d="${d}" pathLength="1" stroke="url(#${gid})"/><circle class="fv-node" data-dramaturgy-in="${j}" cx="${toX}" cy="${y2.toFixed(1)}" r="9"/>`; });
        links = `<defs>${defs}</defs>` + links;
      }
      const minW = R.length ? Math.min(...R.slice(L === 'mosaik' ? 1 : 0).map(r => r[2]).concat(L === 'mosaik' && R.length === 1 ? [R[0][2]] : [])) : 0;
      const minH = R.length ? Math.min(...R.map(r => r[3])) : 0;
      const word = Math.max(4, ...its.map(o => Math.max(...plain(o.h).split(/\s+/).map(w => w.length))));
      const pad = 44, fitW = (L === 'remsor' ? 560 : minW - 2 * pad) / (word * .62);
      const hs = Math.round(Math.max(28, Math.min(L === 'remsor' ? Math.min(52, minH * .36) : Math.min(64, minW / 6.2, minH / 3.2), fitW)));
      const ts = Math.round(L === 'remsor' ? Math.min(32, minH * .22) : Math.max(24, Math.min(34, minW / 13, minH / 5.5)));
      const boxes = its.map((o, j) => {
        const [x, y, w, h] = R[j], big = L === 'mosaik' && j === 0;
        const tight = L !== 'remsor' && L !== 'rad' && h < 380;
        const hB = big ? hs * 1.35 : tight ? Math.min(hs, Math.max(28, h * .16)) : hs, tB = tight ? Math.min(ts, Math.max(22, h * .1)) : ts;
        const fn = Math.round(L === 'rad' ? Math.min(150, w * .36) : L === 'remsor' ? hs * .9 : tight ? Math.max(24, h * .14) : Math.max(30, Math.min(big ? 120 : 84, h * .26)));
        return `<article class="fv-box${big ? ' fv-big' : ''}${L === 'karna' && x < 960 ? ' fv-l' : ''}" data-dramaturgy-in="${j}" data-rect="${Math.round(x)} ${Math.round(y)} ${Math.round(w)} ${Math.round(h)}" style="--fv-i:${j};--tint:${Math.round(100 - j * 100 / Math.max(1, n - 1))}%;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;--fh:${Math.round(hB)}px;--ft:${Math.round(tB)}px;--fn:${fn}px">` +
          `<span class="fv-n">${String(j + 1).padStart(2, '0')}</span><div class="fv-body"><h3>${fmt(o.h)}</h3>${o.t ? `<p>${fmt(o.t)}</p>` : ''}</div></article>`;
      }).join('');
      const f0 = R[0] || [X0, Y0, 0, 0];
      const fcls = { rad: 'fv-beam', rutor: 'fv-glow', remsor: 'fv-sweep' }[L];
      const U = R.length ? [Math.min(...R.map(r => r[0])), Math.min(...R.map(r => r[1])), Math.max(...R.map(r => r[0] + r[2])), Math.max(...R.map(r => r[1] + r[3]))] : [0, 0, 0, 0];
      const aurora = L === 'rutor' ? `<div class="fv-aurora" aria-hidden="true" style="left:${Math.round(U[0])}px;top:${Math.round(U[1])}px;width:${Math.round(U[2] - U[0])}px;height:${Math.round(U[3] - U[1])}px"></div>` : '';
      const track = L === 'rad' && sl.flow && n > 1 ? (() => { const x1 = R[0][0] + R[0][2] / 2, x2 = R[n - 1][0] + R[n - 1][2] / 2, ty = Y0 + H - 34;
        return `<div class="fv-track" aria-hidden="true" style="left:${Math.round(x1)}px;top:${Math.round(ty)}px;width:${Math.round(x2 - x1)}px"></div><div class="fv-trackfill" data-dramaturgy-follow aria-hidden="true" style="left:${Math.round(x1)}px;top:${Math.round(ty)}px;--x0:${Math.round(x1)}px;--x1:${Math.round(x2)}px;--fx:${Math.round(R[0][0])}px;--fw:${Math.round(R[0][2])}px"></div>` +
          R.map((r, j) => `<span class="fv-dot" data-dramaturgy-in="${j}" style="left:${Math.round(r[0] + r[2] / 2)}px;top:${Math.round(ty)}px"></span>`).join(''); })() : '';
      const frame = n && fcls ? `<div class="${fcls}" data-dramaturgy-follow aria-hidden="true" style="--fx:${Math.round(f0[0])}px;--fy:${Math.round(f0[1])}px;--fw:${Math.round(f0[2])}px;--fhh:${Math.round(f0[3])}px"></div>` : '';
      const core = L === 'karna' && R.core ? `<div class="fv-core" style="left:${R.core[0]}px;top:${Math.round(R.core[1])}px;width:${R.core[2]}px;height:${R.core[3]}px"><p>${fmt(sl.text || 'Kärna')}</p>${end ? `<p class="fv-coreend">${fmt(sl.conclusion)}</p>` : ''}</div>` : '';
      let cues = '';
      if (steps) {
        its.forEach((_, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        ((lead || end) && L !== 'karna' ? `<div class="fv-lead">${lead ? `<p class="fv-intro">${fmt(sl.text)}</p>` : ''}${end ? `<p class="fv-end">${fmt(sl.conclusion)}</p>` : ''}</div>` : '') +
        `<div class="fv-stage"${A(anim(ba, 'fade'), 150)}>` + aurora + (links ? `<svg class="fv-svg" viewBox="0 0 1920 1080" aria-hidden="true">${links}</svg>` : '') + track + frame + core + boxes + `</div>` + cues;
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}${sl.flow ? ' data-fv-flow="true"' : ''}`;
      break;
    }
    case 'sammaform': {
      /* Samma form: en struktur ligger still medan betydelsen byter. Noder och kanter har fast
         geometri. Varje vy byter bara etiketterna och vad noder och kanter står för. Före första
         klicket och efter sista syns bara den rena formen. */
      const nodes = [], edges = [], views = [];
      lines(sl.items).forEach(raw => {
        const t = String(raw).replace(/^(- )+/, '').trim();
        let m = t.match(/^nod\s*:\s*(.*)$/i);
        if (m) { const p = m[1].split('|').map(x => x.trim()); const c = (p.length > 1 ? p[1] : p[0]).split(/[\s,]+/).map(Number); nodes.push({ name: p.length > 1 ? p[0] : '', x: Math.max(0, Math.min(100, c[0] || 0)), y: Math.max(0, Math.min(100, c[1] || 0)) }); return; }
        m = t.match(/^kant\s*:\s*(.+?)\s*[-–—]\s*(.+)$/i);
        if (m) { edges.push([m[1].trim(), m[2].trim()]); return; }
        m = t.match(/^vy\s*:\s*(.*)$/i);
        if (m) { const p = m[1].split('|').map(x => x.trim()); views.push({ name: p[0] || '', nod: p[1] || '', kant: p[2] || '', labs: (p[3] || '').split(',').map(x => x.trim()), text: p.slice(4).join(' | ') }); }
      });
      const idx = r => { const n = parseInt(r, 10); if (Number.isFinite(n) && String(n) === r) return n - 1; return nodes.findIndex(o => gtKey(o.name) === gtKey(r)); };
      const E = edges.map(([a, b]) => [idx(a), idx(b)]).filter(([a, b]) => a >= 0 && b >= 0 && a < nodes.length && b < nodes.length && a !== b);
      const lift = plain(title).length > 40 ? 70 : 0, AY = 320 + lift, AH = 580 - lift, R = 18;
      /* Längsta etiketten till höger och vänster avgör hur bred grafen får vara. */
      const labSize = nodes.length <= 6 ? 36 : nodes.length <= 9 ? 30 : 24, labW = t => plain(t || '').length * labSize * .58 + 30;
      const xMax = Math.max(0, ...nodes.map(n => n.x)), xMin = Math.min(100, ...nodes.map(n => n.x));
      const rightW = Math.max(0, ...nodes.filter(n => n.x >= xMax - 1).flatMap((n, _) => views.map(v => labW(v.labs[nodes.indexOf(n)]))));
      const leftW = Math.max(0, ...nodes.filter(n => n.x <= xMin + 1).flatMap(n => views.map(v => labW(v.labs[nodes.indexOf(n)]))));
      const AX = Math.max(800, 760 + leftW - 40), AW = Math.max(420, Math.min(860, 1840 - rightW - AX));
      const P = nodes.map(n => [AX + n.x / 100 * AW, AY + n.y / 100 * AH]);
      const cx = nodes.reduce((a, n) => a + n.x, 0) / (nodes.length || 1), cy = nodes.reduce((a, n) => a + n.y, 0) / (nodes.length || 1);
      const trim = (a, b, d) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L]; };
      const line = ([i, j2]) => { const a = trim(P[i], P[j2], R + 8), b = trim(P[j2], P[i], R + 8); return `x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"`; };
      let svg = E.map(e => `<line class="sf-edge" ${line(e)}/>`).join('');
      views.forEach((v, j) => { svg += `<g class="sf-sweep" data-dramaturgy-in="${j}">` + E.map(e => `<line ${line(e)} pathLength="1"/>`).join('') + `</g>`; });
      svg += P.map(([x, y], q) => `<g class="sf-node" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">` + views.map((_, j) => `<circle class="sf-pulse" data-dramaturgy-in="${j}" r="${R}" style="--d:${q * 70}ms"/>`).join('') + `<circle class="mk" r="${R}"/></g>`).join('');
      const size = nodes.length <= 6 ? 36 : nodes.length <= 9 ? 30 : 24;
      let labs = '';
      nodes.forEach((n, q) => {
        const [x, y] = P[q], dx = n.x - cx, dy = n.y - cy;
        const side = Math.abs(dx) * .8 > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 't' : 'b');
        views.forEach((v, j) => { if (v.labs[q]) labs += `<span class="sf-lab side-${side}" data-dramaturgy-in="${j}" style="left:${Math.round(x)}px;top:${Math.round(y)}px;--gs:${size}px;--d:${q * 70}ms">${fmt(v.labs[q])}</span>`; });
      });
      const pan = `<div class="sf-pan">` + (sl.text ? `<div class="sf-say sf-intro"><p class="sf-text">${fmt(sl.text)}</p></div>` : '') +
        views.map((v, j) => `<div class="sf-say" data-dramaturgy-in="${j}"><p class="sf-count">${j + 1} av ${views.length}</p><h3 class="sf-name">${fmt(v.name)}</h3>` +
          (v.nod || v.kant ? `<dl class="sf-map">${v.nod ? `<div><dt>Noder</dt><dd>${fmt(v.nod)}</dd></div>` : ''}${v.kant ? `<div><dt>Kanter</dt><dd>${fmt(v.kant)}</dd></div>` : ''}</dl>` : '') +
          (v.text ? `<p class="sf-text">${fmt(v.text)}</p>` : '') + `</div>`).join('') +
        `<div class="sf-say sf-end">${sl.conclusion ? `<p class="sf-text">${fmt(sl.conclusion)}</p>` : ''}<p class="sf-chips">${views.map(v => `<span>${fmt(v.name)}</span>`).join('')}</p></div></div>`;
      let cues = '';
      if (steps) {
        views.forEach((_, j) => { cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${st('none')} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="sf-stage"${A(anim(ba, 'fade'), 150)}><svg class="sf-svg" viewBox="0 0 1920 1080" aria-hidden="true">${svg}</svg>${labs}</div>` + pan.replace('<div class="sf-pan">', `<div class="sf-pan" style="top:${360 + lift}px">`) + cues;
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'provning': {
      /* Prövning: ett fall prövas mot kriterier. Alla kriterier syns svagt från början.
         Varje kriterium tänds för sig: först frågan, på nästa klick belägget och omdömet.
         Tidigare kriterier ligger kvar nedtonade, kommande är nästan släckta. Sista klicket
         tänder allt och slutsatsen landar stort. */
      const its = lines(sl.items).slice(0, 5).map(t => { const p = String(t).split('|').map(x => x.trim()); return { q: p[0] || '', ev: p[1] || '', v: p[2] || '' }; });
      let c = 0;
      const rows = its.map((o, j) => {
        const qi = c++, ei = o.ev || o.v ? c++ : -1;
        const v = o.v.toLowerCase(), vc = /^(ja|yes|✓)/.test(v) ? 'ja' : /^(nej|no|✗)/.test(v) ? 'nej' : v ? 'delvis' : '';
        return `<li class="pv-row" data-dramaturgy-in="${ei >= 0 ? qi + ' ' + ei : qi}"><span class="pv-n">${String(j + 1).padStart(2, '0')}</span>` +
          `<h3 class="pv-q">${fmt(o.q)}</h3>` +
          `<p class="pv-ev"${ei >= 0 ? ` data-dramaturgy-in="${ei}"` : ''}>${fmt(o.ev).replace(/\\n/g, '<br>')}</p>` +
          (vc ? `<span class="pv-mark ${vc}"${ei >= 0 ? ` data-dramaturgy-in="${ei}"` : ''}>${esc(o.v)}</span>` : '<span class="pv-mark none"></span>') + `</li>`;
      }).join('');
      let cues = '';
      if (steps) {
        for (let q = 0; q < c; q++) cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${q}"${st('none')} aria-hidden="true"></span>`;
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="pv-stage"${A(anim(ba, 'fade'), 150)}>` + (sl.text ? `<p class="pv-case">${fmt(sl.text)}</p>` : '') +
        `<ol class="pv-list${its.length >= 4 ? ' pv-dense' : ''}">${rows}</ol>` + (sl.conclusion ? `<p class="pv-end">${fmt(sl.conclusion)}</p>` : '') + `</div>` + cues;
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'spegel': case 'ordpar': case 'spektrum': case 'livslopp': case 'lexikon': {
      /* Fem mallar för jämförelser och begrepp. Allt syns från början (eller som kontext),
         varje rad i listan är ett fokussteg, och sista klicket visar helheten med en slutsats. */
      const raw = lines(sl.items).map(t => String(t).replace(/^(- )+/, '').trim());
      const lead = plain(sl.text || ''), end = plain(sl.conclusion || '');
      const X0 = 144, W = 1632, tl = plain(title).length;
      const Y0 = 112 + (sl.caption ? 44 : 0) + Math.max(1, Math.ceil(tl * 30 / W)) * 66 + ((lead || end) ? 20 + Math.max(lead ? Math.ceil(lead.length * 17 / W) : 0, end ? Math.ceil(end.length * 17 / W) : 0) * 46 : 0) + 44;
      const leadHtml = (lead || end) ? `<div class="fv-lead">${lead ? `<p class="fv-intro">${fmt(sl.text)}</p>` : ''}${end ? `<p class="fv-end">${fmt(sl.conclusion)}</p>` : ''}</div>` : '';
      const IN = (j, extra) => ` data-dramaturgy-in="${j}"${extra || ''}`;
      const px = v => Math.round(v) + 'px';
      let stage = '', nSteps = 0;
      if (L === 'spegel') {
        const sides = [], notes = [];
        raw.forEach(t => {
          const m = t.match(/^(vänster|höger)\s*:\s*(.*)$/i);
          if (m) {
            const p = m[2].split('|').map(x => x.trim()); let xy = null;
            if (/^\d+(\.\d+)?\s+\d+(\.\d+)?$/.test(p[0] || '')) xy = p.shift().split(/\s+/).map(Number);
            notes.push({ side: /^v/i.test(m[1]) ? 0 : 1, xy, h: p[0] || '', t: p.slice(1).join(' | ') });
          } else if (sides.length < 2) { const p = t.split('|').map(x => x.trim()); const pic = p.length > 1 && IMG_REF.test(p[p.length - 1]) ? p.pop() : ''; sides.push({ name: p[0] || '', sub: p.slice(1).join(' | '), pic }); }
        });
        while (sides.length < 2) sides.push({ name: sides.length ? 'Höger' : 'Vänster', sub: '', pic: '' });
        const G = 28, pw = (W - G) / 2, H = Math.max(420, 1000 - Y0);
        nSteps = notes.length;
        stage = sides.map((s, k) => {
          const x = X0 + k * (pw + G), mine = notes.map((o, j) => ({ ...o, j })).filter(o => o.side === k);
          const src = img(s.pic || (k === 0 ? sl.image : ''));
          const pins = mine.filter(o => o.xy).map(o => `<i class="sp-pin"${IN(o.j)} style="left:${o.xy[0]}%;top:${o.xy[1]}%"></i>`).join('');
          const caps = mine.map(o => `<div class="sp-note"${IN(o.j)}><b>${fmt(o.h)}</b>${o.t ? `<span>${fmt(o.t)}</span>` : ''}</div>`).join('');
          return `<figure class="sp-side sp-${k ? 'r' : 'l'}"${IN(mine.map(o => o.j).join(' '))} style="left:${px(x)};top:${px(Y0)};width:${px(pw)};height:${px(H)}">` +
            (src ? `<img src="${esc(src)}" alt="${esc(s.name)}">` : `<div class="ph">Ingen bild vald</div>`) +
            `<figcaption class="sp-name"><b>${fmt(s.name)}</b>${s.sub ? `<span>${fmt(s.sub)}</span>` : ''}</figcaption>${pins}<div class="sp-notes">${caps}</div></figure>`;
        }).join('');
      } else if (L === 'ordpar') {
        const its = raw.slice(0, 6).map(t => { const p = t.split('|').map(x => x.trim()); return { a: p[0] || '', b: p[1] || '', t: p.slice(2).join(' | ') }; });
        const n = Math.max(1, its.length); nSteps = its.length;
        const noteH = its.some(o => o.t) ? 150 : 0, avail = 1000 - (Y0 + 60) - noteH - 30, rh = Math.min(150, avail / n), fs = Math.round(Math.min(88, rh * .56)), top = Y0 + 60 + Math.max(0, (avail - n * rh) / 3);
        const heads = `<p class="op-head op-hl" style="top:${px(top - 50)}">${fmt(sl.lt || 'Vänster')}</p><p class="op-head op-hr" style="top:${px(top - 50)}">${fmt(sl.rt || 'Höger')}</p>`;
        const rows = its.map((o, j) => { const y = top + j * rh + rh / 2;
          return `<div class="op-row"${IN(j)} style="top:${px(y)};--fs:${fs}px"><span class="op-a">${fmt(o.a)}</span><svg class="op-link" viewBox="0 0 160 20" aria-hidden="true"><line x1="6" y1="10" x2="154" y2="10"/><circle cx="80" cy="10" r="7"/></svg><span class="op-b">${fmt(o.b)}</span></div>`; }).join('');
        const notes = noteH ? `<div class="op-notes" style="top:${px(top + n * rh + 30)}">` + its.map((o, j) => `<p class="op-note"${IN(j)}>${fmt(o.t)}</p>`).join('') + `</div>` : '';
        stage = `<div class="op-spine" style="top:${px(top - 10)};height:${px(Math.max(0, n * rh + 20))}"></div>` + heads + rows + notes;
      } else if (L === 'spektrum') {
        const its = raw.slice(0, 6).map(t => { const p = t.split('|').map(x => x.trim()); const v = parseFloat(String(p[0]).replace(',', '.')); return { v: Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : 50, h: p[1] || '', t: p.slice(2).join(' | ') }; });
        nSteps = its.length;
        const BX = 220, BW = 1480, BY = Math.round(Math.max(Y0 + 250, 600)), cw = 400;
        const cards = its.map((o, j) => { const x = BX + o.v / 100 * BW, up = j % 2 === 0, cx = Math.max(X0, Math.min(X0 + W - cw, x - cw / 2));
          return `<i class="sk-stem${up ? ' up' : ''}"${IN(j)} style="left:${px(x)};top:${px(up ? BY - 120 : BY + 18)}"></i><span class="sk-mark"${IN(j, ` data-rect="${Math.round(x - 22)} ${BY - 22} 44 44"`)} style="left:${px(x)};top:${px(BY)}"></span>` +
            `<div class="sk-card${up ? ' up' : ''}"${IN(j)} style="left:${px(cx)};${up ? `bottom:${px(1080 - BY + 128)}` : `top:${px(BY + 128)}`};width:${cw}px;--ax:${Math.round(x - cx)}px"><b>${fmt(o.h)}</b>${o.t ? `<span>${fmt(o.t)}</span>` : ''}</div>`; }).join('');
        const first = its.length ? BX + its[0].v / 100 * BW : BX;
        stage = `<div class="sk-bar" style="left:${BX}px;top:${px(BY - 7)};width:${BW}px"></div>` +
          `<p class="sk-pole l" style="left:${px(BX)};top:${px(BY + 30)}">${fmt(sl.lt || 'Ena ytterläget')}</p><p class="sk-pole r" style="left:${px(BX + BW)};top:${px(BY + 30)}">${fmt(sl.rt || 'Andra ytterläget')}</p>` +
          `<span class="sk-cursor" data-dramaturgy-follow aria-hidden="true" style="--fx:${Math.round(first - 22)}px;--fy:${BY - 22}px;--fw:44px;--fhh:44px"></span>` + cards;
      } else if (L === 'livslopp') {
        const lanes = [], events = [], limits = []; let cur = null, j = 0;
        raw.forEach(t => {
          let m = t.match(/^bana\s*:\s*(.*)$/i);
          if (m) { cur = { name: m[1].trim(), ev: [] }; lanes.push(cur); return; }
          m = t.match(/^gräns\s*:\s*(.*)$/i);
          if (m) { const p = m[1].split('|').map(x => x.trim()); limits.push({ v: Math.max(0, Math.min(100, parseFloat(p[0]) || 50)), h: p[1] || '', j: j++ }); return; }
          if (!cur) { cur = { name: '', ev: [] }; lanes.push(cur); }
          const p = t.split('|').map(x => x.trim()); const e = { v: Math.max(0, Math.min(100, parseFloat(p[0]) || 0)), h: p[1] || '', t: p.slice(2).join(' | '), j: j++, lane: lanes.length - 1 };
          cur.ev.push(e); events.push(e);
        });
        nSteps = j;
        const scale = String(sl.scale || '').split('|').map(x => x.trim()).filter(Boolean);
        const AX = 520, AW = 1120, nl = Math.max(1, lanes.length), top = Y0 + 70, bottom = 930, gap = Math.min(300, (bottom - 170 - top) / nl);
        const ly = k => top + gap * (k + .35);
        const laneHtml = lanes.map((l, k) => `<p class="ll-lane" style="top:${px(ly(k))}">${fmt(l.name)}</p><i class="ll-line" style="left:${AX}px;top:${px(ly(k))};width:${AW}px"></i>`).join('');
        const evHtml = events.map(e => { const x = AX + e.v / 100 * AW, y = ly(e.lane);
          return `<span class="ll-dot"${IN(e.j)} style="left:${px(x)};top:${px(y)}"></span><div class="ll-ev"${IN(e.j)} style="left:${px(x)};top:${px(y)}"><b>${fmt(e.h)}</b>${e.t ? `<span>${fmt(e.t)}</span>` : ''}</div>`; }).join('');
        const limHtml = limits.map(g => { const x = AX + g.v / 100 * AW;
          return `<div class="ll-limit"${IN(g.j)} style="left:${px(x)};top:${px(top - 30)};height:${px(bottom - top + 40)}"><span>${fmt(g.h)}</span></div>`; }).join('');
        const ticks = scale.map((s, k) => { const x = AX + (scale.length > 1 ? k / (scale.length - 1) : 0) * AW; return `<p class="ll-tick" style="left:${px(x)};top:${px(bottom + 22)}">${fmt(s)}</p>`; }).join('');
        stage = `<i class="ll-axis" style="left:${AX}px;top:${px(bottom + 10)};width:${AW}px"></i>` + ticks + limHtml + laneHtml + evHtml;
      } else {
        const its = raw.slice(0, 8).map(t => { const p = t.split('|').map(x => x.trim()); return p.length >= 4 ? { w: p[0], k: p[1], d: p[2], e: p.slice(3).join(' | ') } : { w: p[0] || '', k: '', d: p[1] || '', e: p.slice(2).join(' | ') }; });
        nSteps = its.length;
        const n = Math.max(1, its.length), iw = 460, rh = Math.min(96, (1000 - Y0) / n), fs = Math.round(Math.min(44, rh * .46));
        const idx = its.map((o, j) => `<li class="lx-i"${IN(j, ` data-rect="${X0} ${Math.round(Y0 + j * rh)} ${iw} ${Math.round(rh)}"`)} style="top:${px(Y0 + j * rh)};height:${px(rh)};--fs:${fs}px"><span>${String(j + 1).padStart(2, '0')}</span>${fmt(o.w)}</li>`).join('');
        const ex = X0 + iw + 90, ew = X0 + W - ex;
        const entries = its.map((o, j) => `<article class="lx-e"${IN(j)}>${o.k ? `<small>${fmt(o.k)}</small>` : ''}<h3>${fmt(o.w)}</h3><p class="lx-d">${fmt(o.d)}</p>${o.e ? `<p class="lx-x">${fmt(o.e)}</p>` : ''}</article>`).join('');
        stage = `<span class="lx-mark" data-dramaturgy-follow aria-hidden="true" style="--fx:${X0}px;--fy:${px(Y0)};--fw:${iw}px;--fhh:${px(rh)}"></span><ol class="lx-idx">${idx}</ol>` +
          `<div class="lx-entries" style="left:${px(ex)};top:${px(Y0)};width:${px(ew)};height:${px(1000 - Y0)}">${entries}</div>`;
      }
      let cues = '';
      if (steps) {
        for (let q = 0; q < nSteps; q++) { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${q}"${s} aria-hidden="true"></span>`; }
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') + leadHtml +
        `<div class="k5-stage"${A(anim(ba, 'fade'), 150)}>${stage}</div>` + cues;
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'bro': {
      /* Bågen bär stegen, golvet är sammanhanget de börjar och slutar i.
         Med retur blir bron en loop: sista fokus följer resultatet längs golvet tillbaka.
         Geometrin är fast mellan klick. Bara ljus, tjocklek och opacitet ändras. */
      const its = lines(sl.items).slice(0, 5).map(t => { const p = t.split('|'); return { h: p[0].trim(), t: p.slice(1).join('|').trim() }; });
      const n = its.length, loop = !!plain(sl.ret || '');
      const CX = 960, CY = 820, RX = 640, RY = 520, rad = d => d * Math.PI / 180;
      const pt = d => [+(CX + RX * Math.cos(rad(d))).toFixed(2), +(CY - RY * Math.sin(rad(d))).toFixed(2)];
      const angs = n === 1 ? [90] : its.map((_, j) => 150 - j * 120 / (n - 1));
      const P = angs.map(pt), FL = [CX - RX, CY], FR = [CX + RX, CY];
      const Mv = p => `M${p[0]} ${p[1]}`, Ac = p => `A${RX} ${RY} 0 0 1 ${p[0]} ${p[1]}`, Ln = p => `L${p[0]} ${p[1]}`;
      const from = j => j === 0 ? 180 : angs[j - 1], to = j => j === n ? 0 : angs[j];
      const halfArc = Math.PI * (3 * (RX + RY) - Math.sqrt((3 * RX + RY) * (RX + 3 * RY))) / 2, floor = 2 * RX;
      const arcLen = j => halfArc * (from(j) - to(j)) / 180;
      const segD = j => `${Mv(j === 0 ? FL : P[j - 1])} ${Ac(j === n ? FR : P[j])}`;
      const T = (j, extra) => ` data-dramaturgy-target data-dramaturgy-index="${j}"${extra ? ` class="${extra}"` : ''}`;
      const tag = j => (j === 0 ? ' br-first' : '') + (j === n ? ' br-last' : '');
      const dur = len => Math.round(Math.max(1700, Math.min(3600, 900 + len * 1.9)));
      const chev = (x, y, a, j) => `<path${T(j, 'br-chev' + tag(j))} d="M-6 -8 L4 0 L-6 8" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"/>`;
      let segs = '', hls = '', sigs = '', chevs = '';
      for (let j = 0; j <= n; j++) {
        const d = segD(j), mid = (from(j) + to(j)) / 2, m = pt(mid);
        const ang = Math.atan2(RY * Math.cos(rad(mid)), RX * Math.sin(rad(mid))) * 180 / Math.PI;
        const lastLoop = j === n && loop, len = arcLen(j) + (lastLoop ? floor : 0);
        segs += `<path${T(j, 'br-seg' + tag(j))} d="${d}"/>`;
        hls += `<path${T(j, 'br-hl' + tag(j))} d="${d}" pathLength="1" style="--d:${(j * .15).toFixed(2)}s"/>`;
        sigs += `<path${T(j, 'br-sig' + tag(j))} d="${d}${lastLoop ? ' ' + Ln(FL) : ''}" pathLength="1" style="--dur:${dur(len)}ms"/>`;
        chevs += chev(m[0], m[1], ang, j);
      }
      let ret = '';
      if (loop) {
        const rd = `${Mv(FR)} ${Ln(FL)}`, lastLen = arcLen(n) + floor, D = dur(lastLen);
        const land = .8 * (arcLen(n) / lastLen) / (1 + .07);
        segs += `<path${T(n, 'br-seg br-ret br-last')} d="${rd}"/>`;
        hls += `<path${T(n, 'br-hl br-ret br-last')} d="${rd}" pathLength="1" style="--d:${((n + .8) * .15).toFixed(2)}s"/>`;
        chevs += chev(CX, CY, 180, n);
        ret = `<ellipse${T(n, 'br-ripple br-last')} cx="${FR[0]}" cy="${FR[1]}" rx="200" ry="30" style="--dur:${D}ms;--rd:${Math.round(700 + land * D)}ms"/>`;
      }
      const orbit = `${Mv(FL)} ${Ac([CX, CY - RY])} ${Ac(FR)}${loop ? ' ' + Ln(FL) : ''}`;
      const size = n <= 3 ? { h: 76, s: 28, w: 440 } : n === 4 ? { h: 60, s: 26, w: 360 } : { h: 44, s: 24, w: 300 };
      const stops = its.map((o, j) => {
        const [x, y] = P[j], a = angs[j];
        const side = a > 125 ? 'l' : a < 55 ? 'r' : 'c';
        const left = side === 'l' ? x + 70 : side === 'r' ? x - 70 - size.w : x - size.w / 2;
        const top = side === 'c' ? y + (n === 5 ? 44 : 50) : y - (n === 5 ? 12 : size.h * .58);
        return `<div${T(j, `br-lab br-stop side-${side}` + tag(j))} style="left:${Math.round(left)}px;top:${Math.round(top)}px;width:${size.w}px;--brh:${size.h}px;--brs:${size.s}px"><b>${fmt(o.h)}</b>${o.t ? `<span>${fmt(o.t)}</span>` : ''}</div>`;
      }).join('');
      const nodes = P.map((p, j) => `<g${T(j, 'br-node' + tag(j))} transform="translate(${p[0]} ${p[1]})"><circle class="halo" r="32"/><circle class="mk" r="11"/></g>`).join('');
      let cues = '';
      if (steps) {
        for (let j = 0; j <= n; j++) { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; }
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<svg class="br-svg" viewBox="0 0 1920 1080" aria-hidden="true"${A(anim(ba, 'fade'), 150)}>` +
        `<rect class="br-floor" x="0" y="${CY}" width="1920" height="${1080 - CY}"/><line class="br-ground" x1="0" y1="${CY}" x2="1920" y2="${CY}"/>` +
        segs + hls + chevs + ret + sigs + `<path class="br-orbit" d="${orbit}" pathLength="1" style="--dur:${loop ? 9000 : 6000}ms"/>` +
        `<line${T(0, 'br-foot br-first')} x1="${FL[0]}" y1="${CY - 12}" x2="${FL[0]}" y2="${CY + 12}"/><line${T(n, 'br-foot br-last')} x1="${FR[0]}" y1="${CY - 12}" x2="${FR[0]}" y2="${CY + 12}"/>` +
        nodes + `</svg>` + stops +
        `<p${T(0, 'br-lab br-floorlab br-start br-first')} style="left:${FL[0] - 260}px">${fmt(sl.lt || 'Start')}</p>` +
        `<p${T(n, 'br-lab br-floorlab br-end br-last')} style="left:${FR[0] - 260}px">${fmt(sl.rt || 'Mål')}</p>` +
        (loop ? `<p${T(n, 'br-lab br-retlab br-last')}>${fmt(sl.ret)}</p>` : '') +
        (sl.text ? `<p class="br-cap" style="--capw:${n === 5 ? 760 : 1040}px"${A(anim(ba, 'fade'), 400)}>${fmt(sl.text)}</p>` : '') + cues;
      if (plain(title).length > 44) cls = 'br-long';
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}${loop ? ' data-bro-loop="true"' : ''}`;
      break;
    }
    case 'ringar': {
      const its = lines(sl.items).slice(0, 3).map(t => { const p = t.split('|'); return { h: p[0].trim(), t: p.slice(1).join('|').trim() }; });
      const n = Math.max(2, its.length);
      const C = n === 2 ? [[785, 655], [1135, 655]] : [[820, 530], [1100, 530], [960, 770]];
      const r = n === 2 ? 305 : 280;
      const gx = C.reduce((a, p) => a + p[0], 0) / n, gy = C.reduce((a, p) => a + p[1], 0) / n;
      const rings = its.map((o, j) => {
        const [x, y] = C[j]; const vx = x - gx, vy = y - gy, L2 = Math.hypot(vx, vy) || 1;
        const lx = x + vx / L2 * r * .42, ly = y + vy / L2 * r * .42;
        return `<div class="rg c${j}" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px"${steps ? st('pop') : A('pop', 300 + j * 250)}></div><div class="rg-lab" style="left:${Math.round(lx)}px;top:${Math.round(ly)}px"${steps ? ` data-step="${k}" data-step-anim="fade"` : A('fade', 500 + j * 250)}><b>${fmt(o.h)}</b>${o.t ? `<span>${fmt(o.t)}</span>` : ''}</div>`;
      }).join('');
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') + rings +
        (sl.text ? `<div class="rg-mid" style="left:${Math.round(gx)}px;top:${Math.round(gy)}px"${steps ? st('zoom') : A('zoom', 1300)}>${fmt(sl.text)}</div>` : '');
      cls = 'bana-ringar';
      break;
    }
    case 'lins': {
      const uid = 'u' + hash((sl.id || '') + i + L);
      const src = sl.image ? img(sl.image) : '';
      cls = 'bana-lins ' + uid;
      const its = lines(sl.items).slice(0, 6).map((t, j) => {
        const p = t.split('|').map(x => x.trim());
        const m = (p[0] || '').match(/^(\d+(?:[.,]\d+)?)\s*%?\s+(\d+(?:[.,]\d+)?)\s*%?$/);
        const x = m ? parseFloat(m[1].replace(',', '.')) : 25 + (j % 3) * 25, y = m ? parseFloat(m[2].replace(',', '.')) : 35 + Math.floor(j / 3) * 30;
        const rest = m ? p.slice(1) : p;
        return { x, y, h: rest[0] || '', t: rest.slice(1).join(' | ') };
      });
      const lr = Math.max(120, Math.min(360, parseInt(sl.number, 10) || 230));
      let css = `.${uid}{--lx:50%;--ly:50%;--lr:0px}`;
      const caps = its.map((o, j) => {
        const sel = `.${uid}:has(.ln-s.k${j}.in)`;
        css += `${sel}{--lx:${o.x}%;--ly:${o.y}%;--lr:${lr}px}${sel} .ln-c:not(.k${j}){opacity:0;transform:translateY(-50%) translateX(var(--cdx,0)) scale(.96)}${sel} .ln-c.k${j}{opacity:1}`;
        const right = o.x < 55;
        const cx = right ? `calc(${o.x}% + ${lr + 40}px)` : `calc(${o.x}% - ${lr + 40}px - 520px)`;
        return `<span class="ln-s k${j}"${steps ? st('fade') : ''}></span><div class="ln-c k${j}" style="left:${cx};top:${o.y}%">${o.h ? `<b>${fmt(o.h)}</b>` : ''}${o.t ? `<span>${fmt(o.t)}</span>` : ''}</div>`;
      }).join('');
      const lastI = its[its.length - 1];
      if (lastI) css += `.scen.static .${uid}{--lx:${lastI.x}%;--ly:${lastI.y}%;--lr:${lr}px}.scen.static .${uid} .ln-c.k${its.length - 1}{opacity:1}`;
      body = `<style>${css}</style>` + (src ? `<img class="ln-base" src="${esc(src)}" alt="${esc(sl.alt || '')}"${A('fade', 0, ' data-duration="1400"')}><img class="ln-lens" src="${esc(src)}" alt="" aria-hidden="true">` : '<div class="ph">Välj en bild</div>') +
        `<div class="ln-ring" aria-hidden="true"></div><div class="ln-shade" aria-hidden="true"></div>` +
        `<div class="ln-head">${sl.caption ? `<p class="kicker"${A('fade', 200)}>${fmt(sl.caption)}</p>` : ''}${H2('', 'mask')}${sl.text ? `<p class="lead"${A('fade', 600)}>${fmt(sl.text)}</p>` : ''}</div>` + caps;
      break;
    }
    case 'mätare': {
      const uid = 'u' + hash((sl.id || '') + i + L);
      cls = 'bana-mt ' + uid;
      const raw = plain(sl.number || '0');
      let frac = 0;
      const pm = raw.match(/(-?\d+(?:[.,]\d+)?)\s*%/), av = raw.match(/(\d+(?:[.,]\d+)?)\s*(?:av|\/|of)\s*(\d+(?:[.,]\d+)?)/i), nm = raw.match(/-?\d+(?:[.,]\d+)?/);
      if (av) frac = parseFloat(av[1].replace(',', '.')) / parseFloat(av[2].replace(',', '.'));
      else if (pm) frac = parseFloat(pm[1].replace(',', '.')) / 100;
      else if (nm) frac = parseFloat(nm[0].replace(',', '.')) / (parseFloat(String(sl.max || '100').replace(',', '.')) || 100);
      frac = Math.max(0, Math.min(1, frac || 0));
      const cx = 1330, cy = 560, r = 330;
      const pt = deg => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
      const [sx, sy] = pt(135), [ex, ey] = pt(45);
      const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      let ticks = '';
      for (let q = 0; q <= 27; q++) { const deg = 135 + q * 10, a = deg * Math.PI / 180, l = q % 3 === 0 ? 30 : 14; ticks += `M${(cx + (r + 34) * Math.cos(a)).toFixed(1)} ${(cy + (r + 34) * Math.sin(a)).toFixed(1)}L${(cx + (r + 34 + l) * Math.cos(a)).toFixed(1)} ${(cy + (r + 34 + l) * Math.sin(a)).toFixed(1)}`; }
      const off = (100 - frac * 100).toFixed(2);
      body = `<div class="mt-text">${sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : ''}${title ? `<h2${tid(title)}${A(tA('mask'), 100)}>${fmt(title)}</h2>` : ''}${sl.text ? `<p class="lead"${A('fade', 900)}>${fmt(sl.text)}</p>` : ''}</div>` +
        `<svg class="mt-svg" viewBox="0 0 1920 1080" aria-hidden="true"><path class="mt-ticks" d="${ticks}"${A('fade', 200)}/><path class="mt-track" d="${d}" pathLength="100"/><path class="mt-fill" d="${d}" pathLength="100" style="stroke-dashoffset:${off}"${A('gauge', 400, ` data-duration="1800"`)}/></svg>` +
        `<div class="mt-dot" style="offset-path:path('${d}');offset-distance:${(frac * 100).toFixed(2)}%"${A('travel', 400, ' data-from="0%" data-duration="1800"')}></div>` +
        `<p class="big mt-num" style="left:${cx}px;top:${cy}px"${A('count', 400, ' data-duration="1800"')}>${fmt(sl.number || '0')}</p>`;
      break;
    }

    case 'ridå': {
      const src = sl.image ? img(sl.image) : '';
      const n = plain(title).length;
      cls = 'lj-rida ' + (n <= 22 ? 'r-s' : n <= 58 ? 'r-m' : 'r-l');
      body = (src ? `<figure class="rd-img"${A('fade', 0, ' data-duration="900"')}><img src="${esc(src)}" alt="${esc(sl.alt || '')}" data-id="i-${hash(sl.image)}"></figure>` : '') +
        `<div class="rd-veil" aria-hidden="true"></div>` +
        `<div class="rd-cur l" aria-hidden="true"${A('curtainL', 150, ' data-duration="1500"')}></div><div class="rd-cur r" aria-hidden="true"${A('curtainR', 150, ' data-duration="1500"')}></div>` +
        `<div class="rd-text">${sl.caption ? `<p class="lj-kick"${A('fade', 900)}>${fmt(sl.caption)}</p>` : ''}` +
        `<h1${title ? tid(title) : ''}${A(tA('words'), 1000)}>${fmt(title || 'Rubrik')}</h1>` +
        (sl.text ? `<p class="lead"${A(anim(ba, 'rise'), 1600)}>${fmt(sl.text)}</p>` : '') + `</div>`;
      break;
    }
    case 'strålkastare': {
      const ph = lines(sl.items).length ? lines(sl.items) : [title || 'Skriv meningen', 'i delar,', 'en per rad.'];
      const n = ph.join(' ').length;
      cls = 'lj-sp ' + (n <= 56 ? 'p-s' : n <= 110 ? 'p-m' : 'p-l') + (steps ? '' : ' nosteps');
      body = `<div class="sp-beam" aria-hidden="true"${A('beam', 0, ' data-duration="2200"')}></div>` +
        (sl.caption ? `<p class="lj-kick"${A('fade', 200)}>${fmt(sl.caption)}</p>` : '') +
        `<p class="sp-text"${steps ? '' : A('words', 300)}>${ph.map(t => `<span class="sp-p"${steps ? st('hold') : ''}>${fmt(t.trim())}</span>`).join(' ')}</p>` +
        (sl.text ? `<p class="sp-foot"${steps ? st('rise') : A('fade', 1200)}>${fmt(sl.text)}</p>` : '');
      break;
    }
    case 'fokus': {
      const its = lines(sl.items).slice(0, 7).map(t => { const p = t.split('|'), last = (p[p.length - 1] || '').trim(), pic = p.length > 2 && IMG_REF.test(last) ? (p.pop(), last) : ''; return { h: p[0].trim(), t: p.slice(1).join('|').trim(), pic }; });
      /* En bild som tredje fält visas under rubriken när raden har fokus. Bilderna ligger staplade, en per rad. */
      const pics = its.some(o => o.pic);
      cls = 'lj-fk' + (its.length > 4 || Math.max(0, ...its.map(o => plain(o.h).length)) > 16 ? ' many' : '') + (steps ? '' : ' nosteps') + (pics ? ' pics' : '');
      const stage = pics ? `<div class="fk-stage"${steps ? '' : A('fade', 700)}>${its.map(o => o.pic ? `<img class="fk-fig" src="${esc(img(o.pic))}" alt="${esc(plain(o.h))}">` : '<span class="fk-fig"></span>').join('')}</div>` : '';
      body = `<div class="fk-side">${sl.caption ? `<p class="lj-kick"${A('fade')}>${fmt(sl.caption)}</p>` : ''}${H2('', 'words')}${sl.text ? `<p class="lead"${A('fade', 500)}>${fmt(sl.text)}</p>` : ''}${stage}</div>` +
        `<ol class="fk-list"${steps ? '' : A('rise', 400, ' data-stagger="120"')}>${its.map(o => `<li class="fk-i"${steps ? st('hold') : ''}><b>${fmt(o.h)}</b>${o.t ? `<div class="fk-d"><p>${fmt(o.t)}</p></div>` : ''}</li>`).join('')}</ol>`;
      break;
    }
    case 'ordbild': {
      const src = sl.image ? img(sl.image) : '';
      const w = plain(title || 'Ord'), n = w.length;
      cls = 'lj-ob ' + (n <= 6 ? 'o-s' : n <= 10 ? 'o-m' : n <= 16 ? 'o-l' : 'o-xl');
      const bgi = src ? ` style="background-image:url('${esc(src).replace(/'/g, '%27')}')"` : '';
      /* fokuspunkt: x y väljer vilken del av bilden som fyller ordet (bilden förstoras då så att valet märks). */
      const fp = sl.imageDirection && Array.isArray(sl.imageDirection.focus) ? sl.imageDirection.focus : null;
      const wordBg = src && fp ? ` style="background-image:url('${esc(src).replace(/'/g, '%27')}');--ob-x:${+fp[0]}%;--ob-y:${+fp[1]}%"` : bgi;
      body = (src ? `<div class="ob-amb"${bgi} aria-hidden="true"${A('fade', 0, ' data-duration="2000"')}></div>` : '') +
        (sl.caption ? `<p class="lj-kick"${A('fade', 200)}>${fmt(sl.caption)}</p>` : '') +
        `<h2 class="ob-word${src ? ' filled' : ''}${src && fp ? ' focused' : ''}"${wordBg}${title ? tid(title) : ''}${A(tA('blur') === 'words' ? 'blur' : tA('blur'), 300, ' data-duration="1600"')}>${fmt(title || 'Ord')}</h2>` +
        (sl.text ? `<p class="lead"${A(anim(ba, 'rise'), 1100)}>${fmt(sl.text)}</p>` : '');
      break;
    }
    case 'bildfält': {
      const src = sl.image ? img(sl.image) : '';
      cls = 'lj-bf' + (sl.flip ? ' flip' : '') + (src ? '' : ' noimg');
      /* fokuspunkt: x y bestämmer vilken del av bilden som syns i fältet. */
      const fp = sl.imageDirection && Array.isArray(sl.imageDirection.focus) ? sl.imageDirection.focus : null;
      const pos = fp ? ` style="object-position:${+fp[0]}% ${+fp[1]}%;transform-origin:${+fp[0]}% ${+fp[1]}%"` : '';
      body = (src ? `<figure class="bf-img"${A('fade', 0, ' data-duration="1600"')}><img src="${esc(src)}" alt="${esc(sl.alt || '')}" data-id="i-${hash(sl.image)}"${pos}></figure>` : '') +
        `<div class="bf-text">${sl.caption ? `<p class="lj-kick"${A('fade', 200)}>${fmt(sl.caption)}</p>` : ''}${H2('', 'words')}` +
        (sl.text ? `<p class="lead"${A('fade', 600)}>${fmt(sl.text)}</p>` : '') + list(sl.bullets, 'bf-list', anim(ba, 'rise'), 900) + `</div>`;
      break;
    }
    case 'delning': {
      const its = lines(sl.items).slice(0, 3).map(t => { const p = t.split('|'); return { h: p[0].trim(), t: p.slice(1).join('|').trim() }; });
      while (its.length < 2) its.push({ h: its.length ? 'Höger' : 'Vänster', t: '' });
      cls = 'lj-dl';
      const half = (o, s) => `<div class="dl-f ${s}"${steps ? st(s === 'b' ? 'reveal' : 'rise') : A(s === 'b' ? 'reveal' : 'rise', s === 'b' ? 900 : 500)}><h3>${fmt(o.h)}</h3>${o.t ? `<p>${fmt(o.t)}</p>` : ''}</div>`;
      const fields = `<div class="dl-fields">${half(its[0], 'a')}${half(its[1], 'b')}</div>`;
      body = `<div class="dl-head"><div>${sl.caption ? `<p class="lj-kick"${A('fade')}>${fmt(sl.caption)}</p>` : ''}${H2('', 'words')}</div>` +
        (its[2] ? `<p class="dl-ex"${steps ? st('rise') : A('fade', 1400)}>${its[2].h ? `<b>${fmt(its[2].h)}</b> ` : ''}${fmt(its[2].t)}</p>` : '') + `</div>` + fields;
      break;
    }
    case 'ljustal': {
      const raw = plain(sl.number || '0');
      let frac = -1;
      const pm = raw.match(/(-?\d+(?:[.,]\d+)?)\s*%/), av = raw.match(/(\d+(?:[.,]\d+)?)\s*(?:av|\/|of)\s*(\d+(?:[.,]\d+)?)/i), nm = raw.match(/-?\d+(?:[.,]\d+)?/);
      if (av) frac = parseFloat(av[1].replace(',', '.')) / parseFloat(av[2].replace(',', '.'));
      else if (pm) frac = parseFloat(pm[1].replace(',', '.')) / 100;
      else if (nm && sl.max) frac = parseFloat(nm[0].replace(',', '.')) / (parseFloat(String(sl.max).replace(',', '.')) || 100);
      const nlen = raw.length;
      cls = 'lj-lt ' + (nlen <= 4 ? 'n-s' : nlen <= 7 ? 'n-m' : 'n-l');
      body = `<div class="lt-glow" aria-hidden="true"${A('beam', 200, ' data-duration="2400"')}></div>` +
        `<div class="lt-num"><p class="lt-big"${A('count', 300, ' data-duration="1800"')}>${fmt(sl.number || '0')}</p>` +
        (frac >= 0 ? `<div class="lt-bar" aria-hidden="true"><i style="width:${(Math.max(0, Math.min(1, frac)) * 100).toFixed(1)}%"${A('grow', 400, ' data-duration="1800"')}></i></div>` : '') + `</div>` +
        `<div class="lt-text">${sl.caption ? `<p class="lj-kick"${A('fade', 100)}>${fmt(sl.caption)}</p>` : ''}${title ? `<h2${tid(title)}${A(tA('words'), 200)}>${fmt(title)}</h2>` : ''}${sl.text ? `<p class="lead"${A('fade', 1100)}>${fmt(sl.text)}</p>` : ''}</div>`;
      break;
    }


    case 'lameller': {
      const src = sl.image && img(sl.image);
      body = `<div class="sig-picture">${src ? `<img src="${esc(src)}" alt="${esc(sl.alt || '')}"${A('zoom',0,' data-duration="2400"')}>` : ''}</div><div class="sig-slats"${A('slats')}>${Array.from({length:7},(_,j)=>`<i style="--j:${j}"></i>`).join('')}</div><div class="sig-cover">${sl.caption ? `<p class="sig-kicker"${A('fade',700)}>${fmt(sl.caption)}</p>` : ''}<h2${tid(title)}${A(tA('mask'),500)}>${fmt(title)}</h2>${sl.text ? `<p class="lead"${A('rise',1000)}>${fmt(sl.text)}</p>` : ''}</div>`;
      break;
    }
    case 'register': {
      body = H2('', 'mask') + `<div class="sig-register">` + lines(sl.items).slice(0,5).map((v,j)=>{const [h,...b]=v.split('|');return `<article class="sig-panel"${steps ? st('hold') : ' data-open="true"'}><span class="sig-index">0${j+1}</span><h3>${fmt(h)}</h3><p>${fmt(b.join('|'))}</p><span class="sig-tick" aria-hidden="true">↗</span></article>`;}).join('') + `</div>`;
      break;
    }
    case 'samband': {
      body = H2('', 'mask') + `<div class="sig-network"><div class="sig-premises">` + lines(sl.items).slice(0,4).map((v,j)=>{const [h,...b]=v.split('|');return `<article${steps ? st('trace') : A('trace',j*180)}><span class="sig-index">0${j+1}</span><h3>${fmt(h)}</h3><p>${fmt(b.join('|'))}</p><svg viewBox="0 0 500 160" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 80 C250 80 250 ${80+(1-j)*30} 500 ${80+(1-j)*30}"/></svg></article>`;}).join('') + `</div><div class="sig-result"${steps ? st('mask') : A('mask',900)}><span class="sig-kicker">${fmt(sl.caption || 'Sambandet')}</span><p>${fmt(sl.text || '')}</p></div></div>`;
      break;
    }
    case 'marginal': {
      const src=sl.image && img(sl.image), items=lines(sl.items).slice(0,3);
      body=H2('', 'mask')+`<div class="sig-editorial"><figure>${src ? `<img src="${esc(src)}" alt="${esc(sl.alt || '')}">` : '<div class="sig-placeholder">Lägg till en bild</div>'}</figure><div class="sig-notes">`+items.map((v,j)=>{const [h,...b]=v.split('|');return `<article${steps ? st('trace') : A('trace',j*250)}><svg viewBox="0 0 200 20" aria-hidden="true"><path pathLength="1" d="M0 10 H200"/><circle cx="5" cy="10" r="5"/></svg><span class="sig-index">0${j+1}</span><h3>${fmt(h)}</h3><p>${fmt(b.join('|'))}</p></article>`;}).join('')+'</div></div>';
      break;
    }
    case 'sats': {
      body=H2('', 'mask')+`<div class="sig-equation">`+lines(sl.items).slice(0,3).map((v,j)=>{const [h,...b]=v.split('|');return `<article${steps ? st('focusline') : A('focusline',j*220)}><span class="sig-index">${String(j+1).padStart(2,'0')}</span><div class="sig-term">${fmt(h)}</div><p>${fmt(b.join('|'))}</p></article>`;}).join('')+`</div><div class="sig-conclusion${steps ? ' fx-done' : ''}"${steps ? st('mask') : A('mask',1000)}>${fmt(sl.text || '')}</div>`;
      break;
    }


    case 'flode': {
      /* Banor med steg i fast geometri. Varje klick tänder samma steg i alla banor och en markör
         följer flödet. Sista klicket visar hela kedjan och slutsatsen. */
      const lanes = parseFlode(sl.items);
      const n = Math.max(1, ...lanes.map(l => l.steps.length)), two = lanes.length > 1;
      const X0 = 144, W = 1632, col = W / n, xs = [...Array(n)].map((_, j) => X0 + col * (j + .5));
      const railY = two ? [420, 670] : [580];
      const tSize = n >= 5 ? 34 : n === 4 ? 40 : 46, dSize = n >= 5 ? 22 : 26;
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      let svg = '', html = '';
      lanes.forEach((ln, li) => {
        const y = railY[li];
        svg += `<line class="fl-rail" x1="${X0}" y1="${y}" x2="${X0 + W}" y2="${y}"/><line class="fl-prog" x1="${X0}" y1="${y}" x2="${X0 + W}" y2="${y}" pathLength="1"/>`;
        for (let j = 0; j < ln.steps.length - 1; j++) svg += `<path class="fl-chev" d="M-7 -9 L4 0 L-7 9" transform="translate(${((xs[j] + xs[j + 1]) / 2).toFixed(1)} ${y})"/>`;
        ln.steps.forEach((s, j) => {
          const box = s.name === '?', x = xs[j];
          svg += box
            ? `<g class="fl-box"${T(j)} transform="translate(${x.toFixed(1)} ${y})"><rect x="-84" y="-58" width="168" height="116" rx="20"/><text y="24" text-anchor="middle">?</text></g>`
            : `<g class="fl-node"${T(j)} transform="translate(${x.toFixed(1)} ${y})"><circle class="halo" r="32"/><circle class="mk" r="13"/></g>`;
          html += `<div class="fl-st"${T(j)} style="left:${Math.round(x - col / 2 + 16)}px;top:${y + (box ? 78 : 40)}px;width:${Math.round(col - 32)}px;--ft:${tSize}px;--fd:${dSize}px">` +
            (box ? '' : `<b>${fmt(s.name)}</b>`) + (s.text ? `<p>${fmt(s.text)}</p>` : '') + `</div>`;
        });
        if (ln.name) html += `<p class="fl-lane" style="left:${X0}px;top:${y - 72}px">${fmt(ln.name)}</p>`;
        html += `<i class="fl-tok" style="top:${y}px" aria-hidden="true"></i>`;
      });
      let cues = '';
      if (steps) {
        xs.forEach((x, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}" data-dramaturgy-progress="${((x - X0) / W).toFixed(4)}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        (sl.text ? `<p class="lead fl-lead"${A(anim(ba, 'fade'), 250)}>${fmt(sl.text)}</p>` : '') +
        `<div class="fl-stage"${A(anim(ba, 'fade'), 150)}><svg class="fl-svg" viewBox="0 0 1920 1080" aria-hidden="true">${svg}</svg>${html}</div>` +
        (sl.conclusion ? `<p class="fl-end" style="top:${two ? 870 : 820}px">${fmt(sl.conclusion)}</p>` : '') + cues;
      if (plain(title).length > 44) cls = 'fl-long';
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'urval': {
      /* En helhet av punkter i grupper och ett urval ur den. Geometrin är fast: punkterna flyttar sig aldrig.
         Klick 1 lyfter fram urvalet, klick 2 den mest underrepresenterade gruppen, klick 3 helheten. */
      const gs = parseUrval(sl.items);
      const cols = 16, rows = 10, N = cols * rows, S = 40, gap = 52, FX = 144, FY = 330;
      const popN = allocate(gs.map(g => g.pop), N), samN = allocate(gs.map(g => g.sam), S).map((v, j) => Math.min(v, popN[j]));
      let seed = (parseInt(hash(gs.map(g => g.name + '|' + g.pop + '|' + g.sam).join(';')), 36) % 2147483646) + 1;
      const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const shuffle = a => { for (let q = a.length - 1; q > 0; q--) { const r = Math.floor(rnd() * (q + 1)); [a[q], a[r]] = [a[r], a[q]]; } return a; };
      const cells = shuffle(popN.flatMap((c, j) => Array(c).fill(j)));
      const taken = gs.map(() => 0), sel = new Set();
      shuffle(cells.map((_, q) => q)).forEach(q => { const g = cells[q]; if (taken[g] < samN[g]) { taken[g]++; sel.add(q); } });
      const sum = a => a.reduce((x, y) => x + y, 0) || 1, sp0 = sum(gs.map(g => g.pop)), ss0 = sum(gs.map(g => g.sam));
      const pp = gs.map(g => Math.round(g.pop / sp0 * 100)), sp = gs.map(g => Math.round(g.sam / ss0 * 100));
      let skew = -1, worst = 0;
      gs.forEach((g, j) => { if (pp[j] - sp[j] > worst) { worst = pp[j] - sp[j]; skew = j; } });
      const LA = sl.lt || 'Helheten', LB = sl.rt || 'Urvalet';
      const dots = cells.map((g, q) => `<circle class="ur-dot g${g}${sel.has(q) ? ' sel' : ''}${g === skew ? ' skew' : ''}" cx="${FX + gap / 2 + (q % cols) * gap}" cy="${FY + gap / 2 + Math.floor(q / cols) * gap}" r="16"/>`).join('');
      const rowsHtml = gs.map((g, j) => `<div class="ur-row g${j}${j === skew ? ' skew' : ''}"${j === skew ? ' data-dramaturgy-target data-dramaturgy-index="1"' : ''}>` +
        `<p class="ur-name"><i aria-hidden="true"></i>${fmt(g.name)}</p>` +
        `<div class="ur-bar a"><span style="--w:${pp[j]}%"></span><em>${fmt(LA)} ${pp[j]} %</em></div>` +
        `<div class="ur-bar b"><span style="--w:${sp[j]}%"></span><em>${fmt(LB)} ${sp[j]} %</em></div></div>`).join('');
      const note = skew >= 0 ? `<p class="ur-note">${fmt(gs[skew].name)}: ${pp[skew]} % av ${fmt(LA.toLowerCase())}, men ${sp[skew]} % av ${fmt(LB.toLowerCase())}.</p>` : '';
      let cues = '';
      if (steps) {
        const cue = j => { const s = st('none'); return `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; };
        cues = cue(0) + (skew >= 0 ? cue(1) : '') + `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="ur-stage"${A(anim(ba, 'fade'), 150)}><svg class="ur-svg" viewBox="0 0 1920 1080" aria-hidden="true"><g class="ur-field" data-dramaturgy-target data-dramaturgy-index="0">${dots}</g></svg>` +
        `<p class="ur-lab" style="left:${FX}px;top:${FY - 48}px">${fmt(LA)}</p>` +
        `<div class="ur-pan" style="left:1060px;top:${FY}px;width:716px">${rowsHtml}<div class="ur-foot">${note}` +
        (sl.conclusion ? `<p class="ur-end">${fmt(sl.conclusion)}</p>` : '') + `</div><p class="ur-res">${fmt(sl.reservation || 'Illustration, inte verkliga siffror.')}</p></div></div>` + cues;
      if (plain(title).length > 44) cls = 'fl-long';
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'forgrening': {
      /* Ett släktträd över tid. Stammen går till idag, grenar skjuter ut ur sin förälder vid sin tid.
         Tidsaxeln är schematisk: varje förgreningstid får en egen kolumn. Klicken följer grenarna i
         tidsordning; tidigare grenar står kvar, kommande syns svagt. Sista klicket visar hela trädet. */
      const nodes = parseForgrening(sl.items);
      const root = nodes.find(n => !n.p) || nodes[0];
      const X0 = 144, XN = 1700, LT = 350, LB = 770;
      const times = [...new Set(nodes.filter(n => n !== root && n.p).map(n => n.t))].sort((a, b) => a - b);
      const step = (XN - X0) / (times.length + .5);
      const xt = t => X0 + step * (times.indexOf(t) + .5);
      /* Banor: djupet först, senaste barnet närmast föräldern så att ingen gren korsar en befintlig bana. */
      const order = [];
      const visit = n => {
        order.push(n);
        const groups = [...new Set(n.kids.map(c => c.t))].sort((a, b) => b - a);
        groups.forEach(t => n.kids.filter(c => c.t === t).forEach(visit));
      };
      if (root) visit(root);
      nodes.forEach(n => { if (!order.includes(n)) order.push(n); });
      const gapY = order.length > 1 ? Math.min(90, (LB - LT) / (order.length - 1)) : 0;
      order.forEach((n, j) => { n.y = LT + gapY * j; });
      nodes.forEach(n => {
        const split = [...new Set(n.kids.map(c => c.t))].sort((a, b) => a - b).find(t => n.kids.filter(c => c.t === t).length > 1);
        n.xe = split != null ? xt(split) : XN;
        n.x0 = n.p ? xt(n.t) : X0;
      });
      const seq = [...nodes].sort((a, b) => (a === root ? -Infinity : a.t) - (b === root ? -Infinity : b.t));
      seq.forEach((n, j) => { n.j = j; });
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      let svg = '', html = '', notes = '';
      svg += `<line class="fg-now" x1="${XN}" y1="${LT - 40}" x2="${XN}" y2="${LB + 40}"/><line class="fg-axis" x1="${X0}" y1="${LB + 50}" x2="${XN}" y2="${LB + 50}"/>`;
      times.forEach(t => {
        const at = nodes.filter(n => n !== root && n.t === t), x = xt(t);
        svg += `<line class="fg-tick" data-dramaturgy-in="${at.map(n => n.j).join(' ')}" x1="${x.toFixed(1)}" y1="${LB + 42}" x2="${x.toFixed(1)}" y2="${LB + 58}"/>`;
        html += `<p class="fg-time" data-dramaturgy-in="${at.map(n => n.j).join(' ')}" style="left:${Math.round(x - 110)}px;top:${LB + 70}px">${fmt(at[0].tl)}</p>`;
      });
      html += `<p class="fg-time fg-today" style="left:${XN - 110}px;top:${LB + 70}px">idag</p>`;
      seq.forEach(n => {
        const y = n.y, x0 = n.x0;
        let d, lx = x0 + 4;
        if (n.p) {
          const yp = n.p.y, dx = Math.max(60, Math.min(130, Math.abs(y - yp) * .45));
          d = `M${x0.toFixed(1)} ${yp.toFixed(1)} C${(x0 + dx / 2).toFixed(1)} ${yp.toFixed(1)} ${(x0 + dx / 2).toFixed(1)} ${y.toFixed(1)} ${(x0 + dx).toFixed(1)} ${y.toFixed(1)} L${n.xe.toFixed(1)} ${y.toFixed(1)}`;
          lx = x0 + dx + 14;
        } else d = `M${X0} ${y.toFixed(1)} L${n.xe.toFixed(1)} ${y.toFixed(1)}`;
        svg += `<g class="fg-br${n.xe < XN ? ' ends' : ''}"${T(n.j)}><path class="fg-base" d="${d}"/><path class="fg-draw" d="${d}" pathLength="1"/>` +
          `<circle class="fg-dot" cx="${x0.toFixed(1)}" cy="${(n.p ? n.p.y : y).toFixed(1)}" r="8"/>` +
          (n.xe < XN ? `<circle class="fg-cap" cx="${n.xe.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/>` : '') + `</g>`;
        html += `<p class="fg-lab"${T(n.j)} style="left:${Math.round(lx)}px;top:${Math.round(y - 46)}px">${fmt(n.name)}</p>`;
        if (n.text) notes += `<p class="fg-note"${T(n.j)}>${n.tl ? `<span>${fmt(n.tl)}</span>` : ''}${fmt(n.text)}</p>`;
      });
      let cues = '';
      if (steps) {
        seq.forEach(n => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${n.j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="fg-stage"${A(anim(ba, 'fade'), 150)}><svg class="fg-svg" viewBox="0 0 1920 1080" aria-hidden="true">${svg}</svg>${html}` +
        `<div class="fg-foot" style="top:${LB + 130}px">${notes}${sl.conclusion ? `<p class="fg-end">${fmt(sl.conclusion)}</p>` : ''}</div></div>` + cues;
      if (plain(title).length > 44) cls = 'fl-long';
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'klipp': {
      /* Ett klipp med ett uppdrag: något att titta efter före (text), klippet på första klicket och en fråga efter (slutsats).
         Själva spelaren skapas först på klicket och bara vid visning, se syncClips i player(). */
      const yt = youTube(sl.video), file = yt ? '' : (sl.video ? img(sl.video) : '');
      const own = sl.image ? img(sl.image) : '';
      const thumb = yt ? `https://i.ytimg.com/vi/${yt.id}/` : '';
      const alt = esc(sl.alt || plain(title) || 'Klipp');
      const poster = own ? `<img class="kp-poster" src="${esc(own)}" alt="${alt}">`
        : yt ? `<img class="kp-poster" src="${thumb}maxresdefault.jpg" onerror="this.onerror=null;this.src='${thumb}hqdefault.jpg'" alt="${alt}">`
        : file ? `<video class="kp-poster" src="${esc(file)}#t=0.1" muted playsinline preload="metadata" aria-hidden="true"></video>` : '<div class="kp-poster ph">Inget klipp valt</div>';
      const source = yt ? ` data-clip-yt="${yt.id}" data-clip-start="${yt.start}"` : file ? ` data-clip-src="${esc(file)}"` : '';
      const after = sl.conclusion || '';
      cls = after ? '' : 'kp-single';
      body = `<div class="kp-side">${sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : ''}${H2(plain(title).length > 40 ? 'long' : '', 'rise')}` +
        (sl.text ? `<div class="kp-task"${A('fade', 450)}><span>Titta efter</span><p>${fmt(sl.text)}</p></div>` : '') + `</div>` +
        `<figure class="kp-screen"${source}><div class="kp-frame"${A('zoom', 200)}>${poster}<div class="kp-live"></div>${source ? '<button class="kp-play" type="button" aria-label="Spela klippet"></button>' : ''}</div></figure>` +
        (after ? `<div class="kp-after"><span>Efter klippet</span><p>${fmt(after)}</p></div>` : '') +
        (yt ? `<a class="kp-open" href="https://www.youtube.com/watch?v=${yt.id}${yt.start ? `&t=${yt.start}s` : ''}" target="_blank" rel="noopener"${A('fade', 700)}>Öppna på YouTube ↗</a>` : '') +
        (steps ? `<i data-clip-play${st('none')} aria-hidden="true"></i>${after ? `<i data-clip-after${st('none')} aria-hidden="true"></i>` : ''}` : '');
      attrs += ' data-clip-state="before"';
      break;
    }
    case 'mobil': {
      /* En konversation i en Android-telefon, ett meddelande per klick. Avsändarna skrivs "namn: text"
         och "du: text" är den som håller i telefonen. Bredvid står rubrik, ingress och en kommentar per klick. */
      const cfg = {}, lines2 = [], notes = {};
      lines(sl.items).forEach(raw => {
        const t = String(raw).replace(/^(- )+/, '').trim(), kv = t.match(/^([^:|]{1,28}?)\s*:\s*(.+)$/);
        if (kv && /^app$/i.test(kv[1].trim())) { cfg.app = kv[2].trim(); return; }
        if (kv && /^tid$/i.test(kv[1].trim())) { cfg.time = kv[2].trim(); return; }
        if (kv && /^under(rubrik)?$/i.test(kv[1].trim())) { cfg.sub = kv[2].trim(); return; }
        if (kv && /^not$/i.test(kv[1].trim())) { const m = kv[2].match(/^(\d+)\s*\|\s*(.*)$/); if (m) notes[+m[1]] = m[2]; return; }
        if (kv) lines2.push({ who: kv[1].trim(), text: kv[2].trim() }); else if (t) lines2.push({ who: 'system', text: t });
      });
      const { msgs, senders } = phoneMsgs(lines2);
      /* Klicken: varje meddelande som inte är en systemrad är ett klick. Systemrader följer med nästa meddelande. */
      let nStep = 0; const stepOf = [];
      msgs.forEach(m => { stepOf.push(m.sys ? null : nStep); if (!m.sys) nStep++; });
      for (let q = msgs.length - 1, nx = null; q >= 0; q--) { if (stepOf[q] == null) stepOf[q] = nx; else nx = stepOf[q]; }
      const hasEnd = !!plain(sl.conclusion || ''), IN = arr => arr.length ? ` data-dramaturgy-in="${arr.join(' ')}"` : '';
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`, from = s => Array.from({ length: Math.max(0, nStep - s) }, (_, q) => s + q);
      const feed = msgs.map((m, q) => {
        const s = stepOf[q];
        return s == null ? phoneMsg(m, { cls: 'always' }) : phoneMsg(m, { cls: 'fin', attrs: IN(from(s)), dots: IN([s]) });
      }).join('');
      const app = cfg.app || (senders.length === 1 ? senders[0] : 'Gruppchatt'), sub = cfg.sub || (senders.length > 1 ? `${senders.length + 1} deltagare` : '');
      const side = (sl.text ? `<p class="mb-intro">${fmt(sl.text)}</p>` : '') + `<div class="mb-says${sl.text ? '' : ' top'}">` +
        Array.from({ length: nStep }, (_, s) => notes[s + 1] ? `<p class="mb-say"${T(s)}>${fmt(notes[s + 1])}</p>` : `<i${T(s)}></i>`).join('') +
        (hasEnd ? `<p class="mb-say mb-end">${fmt(sl.conclusion)}</p>` : '') + `</div>`;
      let cues = '';
      if (steps && nStep) {
        for (let s2 = 0; s2 < nStep; s2++) { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${s2}"${s} aria-hidden="true"></span>`; }
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="mb-stage"${A(anim(ba, 'rise'), 150)}>${side}${phoneShell({ app, sub, time: cfg.time }, feed, 'mb-phone ph-steps')}</div>` + cues;
      if (plain(title).length > 40) cls = 'fl-long';
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps && nStep ? 'overview' : 'restored'}"${steps && nStep ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'kretslopp': {
      /* En process som går runt. Stegen sitter på en ring och en ring av ljus glider ett steg per klick,
         medan mitten förklarar steget. En ingång leder in i kretsloppet och ett steg kan ha en utgång ut ur
         det. Näst sista klicket sluter ringen, sista visar helheten med slutsatsen i mitten. */
      const its = lines(sl.items).slice(0, 6).map(t => { const p = String(t).replace(/^(- )+/, '').split('|').map(s => s.trim()); return { h: p[0] || '', t: p[1] || '', ut: p[2] || '' }; }).filter(o => o.h);
      const n = Math.max(2, its.length), uid = 'u' + hash((sl.id || '') + i + L);
      const cx = 880, cy = 640, R = 270, rad = d => d * Math.PI / 180, f1 = v => v.toFixed(1);
      const angOf = j => -90 + j * 360 / n, at = (d, r = R) => [cx + r * Math.cos(rad(d)), cy + r * Math.sin(rad(d))];
      const hasStart = !!plain(sl.start || ''), hasRet = !!plain(sl.ret || '');
      const off = hasStart ? 1 : 0, cueOf = j => off + j, retCue = off + its.length, total = off + its.length + (hasRet ? 1 : 0);
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`, IN = arr => arr.length ? ` data-dramaturgy-in="${arr.join(' ')}"` : '';
      const range = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, q) => a + q);
      const mk = (id, c) => `<marker id="${id}${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path class="${c}" d="M0 0 L10 5 L0 10 z"/></marker>`;
      let svg = `<defs>${mk('klm', 'kl-mk')}${mk('klo', 'kl-mk-on')}${mk('klx', 'kl-mk-x')}</defs><circle class="kl-track" cx="${cx}" cy="${cy}" r="${R}"/>`, html = '', css = '';
      /* Bågarna mellan stegen. En båge tänds när markören har passerat den och står kvar varvet ut. */
      const gap = 36 / R * 180 / Math.PI;
      its.forEach((o, j) => {
        const a1 = angOf(j) + gap, a2 = angOf(j + 1) - gap, [x1, y1] = at(a1), [x2, y2] = at(a2);
        const d = `M${f1(x1)} ${f1(y1)} A${R} ${R} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${f1(x2)} ${f1(y2)}`;
        const on = j === its.length - 1 ? (hasRet ? [retCue] : []) : [cueOf(j + 1)];
        svg += `<path class="kl-arc" d="${d}" marker-end="url(#klm${uid})"/><path class="kl-arc-on fin" d="${d}" pathLength="1" marker-end="url(#klo${uid})"${IN(on)}/>`;
      });
      its.forEach((o, j) => {
        const a = angOf(j), [x, y] = at(a), c = cueOf(j), seen = range(c, total), co = Math.cos(rad(a)), si = Math.sin(rad(a));
        const side = co > .35 ? 'r' : co < -.35 ? 'l' : si < 0 ? 't' : 'b', q = /\?\s*$/.test(plain(o.h));
        svg += `<g class="kl-node"><circle class="kl-dot" cx="${f1(x)}" cy="${f1(y)}" r="22"/><circle class="kl-seen fin" cx="${f1(x)}" cy="${f1(y)}" r="22"${IN(seen)}/>` +
          `<circle class="kl-cur" cx="${f1(x)}" cy="${f1(y)}" r="22"${IN([c])}/><text class="kl-num" x="${f1(x)}" y="${f1(y + 7)}" text-anchor="middle">${j + 1}</text></g>`;
        const lx = side === 'r' ? x + 44 : side === 'l' ? x - 44 : x, ly = side === 't' ? y - 44 : side === 'b' ? y + 44 : y;
        const lift = o.ut && (side === 'r' || side === 'l') ? ' up' : '';
        html += `<div class="kl-lab ${side}${lift}" style="left:${f1(lx)}px;top:${f1(ly)}px"${IN(seen)}><b${IN([c])}>${fmt(o.h)}</b></div>`;
        if (o.ut) {
          /* Utgången går vågrätt ut ur ringen, åt det håll steget sitter. */
          const dir = x >= cx - 1 ? 1 : -1, xe = cx + dir * (R + 150), x0 = x + dir * 28;
          const d = `M${f1(x0)} ${f1(y)} H${f1(xe - dir * 16)}`;
          svg += `<path class="kl-exit" d="${d}"/><path class="kl-exit-on fin" d="${d}" pathLength="1" marker-end="url(#klx${uid})"${IN([c])}/>`;
          html += `<div class="kl-out ${dir > 0 ? 'r' : 'l'}" style="left:${f1(xe)}px;top:${f1(y)}px"${IN(seen)}><div${IN([c])}><span>${q ? 'Ja' : 'Utgång'}</span><b>${fmt(o.ut)}</b></div></div>`;
          if (q) { const [tx, ty] = at(a + gap + 9, R - 34); html += `<span class="kl-tag fin" style="left:${f1(tx)}px;top:${f1(ty)}px"${IN(seen)}>Nej</span>`; }
        }
      });
      if (hasStart) {
        /* Ingången leder in i första steget från vänster. */
        const [x, y] = at(angOf(0)), w = Math.min(420, x - 144 - 150), x1 = 144 + w + 18, d = `M${f1(x1)} ${f1(y)} H${f1(x - 34)}`;
        svg += `<path class="kl-in" d="${d}"/><path class="kl-in-on fin" d="${d}" pathLength="1" marker-end="url(#klo${uid})"${IN([0])}/>`;
        html += `<div class="kl-start" style="left:144px;top:${f1(y)}px;width:${Math.round(w)}px"${IN(range(0, total))}><div${IN([0])}><span>Start</span><b>${fmt(sl.start)}</b></div></div>`;
      }
      /* Ljusringen som går runt: ett varv är 360 grader, så den fortsätter framåt när kretsloppet sluts. */
      svg += `<g class="kl-tok"><circle cx="${cx}" cy="${cy - R}" r="36"/></g>`;
      if (hasStart) css += `.${uid}[data-dramaturgy-focus="0"] .kl-tok{opacity:1}`;
      its.forEach((o, j) => { css += `.${uid}[data-dramaturgy-focus="${cueOf(j)}"] .kl-tok{opacity:1;transform:rotate(${f1(j * 360 / n)}deg)}`; });
      if (hasRet) css += `.${uid}[data-dramaturgy-focus="${retCue}"] .kl-tok{opacity:1;transform:rotate(360deg)}`;
      const hub = R - 76;
      html += `<div class="kl-hub" style="left:${cx - hub}px;top:${cy - hub}px;width:${2 * hub}px;height:${2 * hub}px">` +
        `<div class="kl-say kl-core">${sl.core ? `<b>${fmt(sl.core)}</b>` : ''}${sl.text ? `<p>${fmt(sl.text)}</p>` : ''}</div>` +
        (hasStart ? `<div class="kl-say"${T(0)}><span>Start</span><p>${fmt(sl.start)}</p></div>` : '') +
        its.map((o, j) => `<div class="kl-say"${T(cueOf(j))}><span>${j + 1} · ${fmt(o.h)}</span><p>${fmt(o.t || o.h)}</p></div>`).join('') +
        (hasRet ? `<div class="kl-say kl-ret"${T(retCue)}><span>Upprepa</span><p>${fmt(sl.ret)}</p></div>` : '') +
        (sl.conclusion ? `<div class="kl-say kl-end"><p>${fmt(sl.conclusion)}</p></div>` : '') + `</div>`;
      let cues = '';
      if (steps && its.length) {
        for (let k2 = 0; k2 < total; k2++) { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${k2}"${s} aria-hidden="true"></span>`; }
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = `<style>${css}</style>` + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="kl-stage"${A(anim(ba, 'fade'), 150)}><svg class="kl-svg" viewBox="0 0 1920 1080" aria-hidden="true">${svg}</svg>${html}</div>` + cues;
      cls = uid + (plain(title).length > 44 ? ' fl-long' : '');
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps && its.length ? 'overview' : 'restored'}"${steps && its.length ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'formel': {
      /* En formel i stor text. Varje klick tänder en term i sin färg och visar förklaringen under,
         medan resten av formeln tonas ned. Tända termer behåller färgen. Sista klicket visar allt. */
      const formula = String(sl.text || '').split('\n')[0].trim();
      const terms = lines(sl.items).slice(0, 5).map(v => { const [t, ...b] = String(v).replace(/^(- )+/, '').split('|'); return { t: t.trim(), text: b.join('|').trim() }; });
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`, n = terms.length;
      const from = j => Array.from({ length: n }, (_, t) => t).filter(t => t >= j).join(' ');
      /* Termerna letas upp i formeln från vänster; en term som inte finns i formeln förklaras ändå. */
      const hits = [];
      terms.forEach((tm, j) => {
        let at = -1, pos = 0;
        while (tm.t && (at = formula.indexOf(tm.t, pos)) >= 0 && hits.some(h => at < h.at + h.len && h.at < at + tm.t.length)) pos = at + 1;
        if (tm.t && at >= 0) hits.push({ at, len: tm.t.length, j });
      });
      hits.sort((a, b) => a.at - b.at);
      let fHtml = '', pos = 0;
      hits.forEach(h => {
        fHtml += `<span class="fm-op">${fmt(formula.slice(pos, h.at))}</span><span class="fm-t c${h.j}" data-dramaturgy-in="${from(h.j)}"><span class="fm-now" data-dramaturgy-in="${h.j}">${fmt(formula.slice(h.at, h.at + h.len))}</span></span>`;
        pos = h.at + h.len;
      });
      fHtml += `<span class="fm-op">${fmt(formula.slice(pos))}</span>`;
      const size = Math.round(Math.max(64, Math.min(150, 2600 / Math.max(8, formula.length))));
      const says = terms.map((tm, j) => `<div class="fm-say c${j}"${T(j)}><b>${fmt(tm.t)}</b><p>${fmt(tm.text)}</p></div>`).join('');
      let cues = '';
      if (steps && n) {
        terms.forEach((_, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="fm-stage"${A(anim(ba, 'rise'), 200)}><p class="fm-f" style="font-size:${size}px">${fHtml}</p>` +
        `<div class="fm-says">${says}${sl.conclusion ? `<p class="fm-end">${fmt(sl.conclusion)}</p>` : ''}</div></div>` + cues;
      if (plain(title).length > 44) cls = 'fl-long';
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps && n ? 'overview' : 'restored'}"${steps && n ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'kodskrivning': {
      /* Koden skrivs fram i ett terminalfönster med blinkande markör, i realtid eller en rad per klick.
         Därefter lyfter klicken fram rader och uttryck, med en förklaring vid raden. */
      const cfg = {}, marks = [];
      lines(sl.items).forEach(t => {
        const s = String(t).replace(/^(- )+/, '').trim(), m = s.match(/^takt\s*:\s*(.*)$/i);
        if (m) { cfg.takt = m[1].trim().toLowerCase(); return; }
        const p = s.split('|').map(x => x.trim()), ln = parseInt(p[0], 10);
        if (ln > 0) marks.push({ line: ln, token: p[1] || '', text: p[2] || '', result: p.slice(3).join(' | ') });
      });
      /* "pop(0) -> pop()" byter ut uttrycket i det klicket och behåller det nya efteråt. */
      marks.forEach(mk => { const sw = mk.token.split(/\s*(?:->|→)\s*/); if (sw.length === 2 && sw[0]) { mk.token = sw[0]; mk.swap = sw[1]; } });
      const code = String(sl.text || '').split(String.fromCharCode(13)).join('').split('\n').slice(0, 22);
      const perLine = /rad/.test(cfg.takt || ''), L2 = code.length;
      const lh = Math.floor(Math.min(48, 590 / Math.max(1, L2))), fs = Math.round(Math.min(32, lh * .7));
      const KW = /^(def|class|return|if|elif|else|while|for|in|not|and|or|is|continue|break|import|from|as|pass|lambda|with|try|except|finally|raise|yield|True|False|None|function|const|let|var|new|this|of|async|await|null|true|false|public|private|static|void|int|double|boolean|String|print)$/;
      const hl = seg => {
        let out = '', m; const re = /(#.*$|\/\/.*$)|([fFrRbB]?"(?:[^"\\]|\\.)*"?|[fFrRbB]?'(?:[^'\\]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(\s*\()?|([^A-Za-z_\d#"'\/]+)|([\s\S])/g;
        while ((m = re.exec(seg))) {
          if (m[1]) out += `<i class="c">${esc(m[1])}</i>`;
          else if (m[2]) out += `<i class="s">${esc(m[2])}</i>`;
          else if (m[3]) out += `<i class="n">${esc(m[3])}</i>`;
          else if (m[4]) out += KW.test(m[4]) ? `<i class="k">${esc(m[4])}</i>${esc(m[5] || '')}` : m[5] ? `<i class="f">${esc(m[4])}</i>${esc(m[5])}` : esc(m[4]);
          else out += esc(m[6] || m[7] || '');
          if (!m[0]) re.lastIndex++;
        }
        return out;
      };
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      const rowsHtml = code.map((raw, q) => {
        const on = marks.map((mk, j) => mk.line === q + 1 ? j : -1).filter(j => j >= 0);
        /* Varje uttryck lyser i sina egna klick. Ett utbytt uttryck står kvar i alla senare klick. */
        const spans = [];
        on.forEach(j => {
          const mk = marks[j]; if (!mk.token) return;
          let sp = spans.find(x => x.token === mk.token);
          if (!sp) { const at = raw.indexOf(mk.token); if (at < 0 || spans.some(x => at < x.at + x.token.length && x.at < at + mk.token.length)) return; sp = { at, token: mk.token, idx: [] }; spans.push(sp); }
          sp.idx.push(j); if (mk.swap != null && sp.swap == null) { sp.swap = mk.swap; sp.from = j; }
        });
        spans.sort((a, b) => a.at - b.at);
        let html = '', pos = 0, len = raw.length;
        spans.forEach(sp => {
          let inner = hl(sp.token);
          if (sp.swap != null) {
            /* Bara det som skiljer raderas och skrivs om: pop(0) -> pop() tar bort nollan. */
            const a = sp.token, b = sp.swap, later = marks.map((_, j) => j).filter(j => j >= sp.from);
            let p = 0, q = 0;
            while (p < a.length && p < b.length && a[p] === b[p]) p++;
            while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
            const oldMid = a.slice(p, a.length - q), newMid = b.slice(p, b.length - q);
            inner = hl(a.slice(0, p)) + `<span class="ks-swap fin" style="--o:${Math.max(1, oldMid.length)};--w:${Math.max(1, newMid.length)}" data-dramaturgy-in="${later.join(' ')}"><s>${hl(oldMid)}</s><ins>${hl(newMid)}</ins></span>` + hl(a.slice(a.length - q));
            len = Math.max(len, raw.length - a.length + b.length);
          }
          html += hl(raw.slice(pos, sp.at)) + `<mark data-dramaturgy-in="${sp.idx.join(' ')}">${inner}</mark>`; pos = sp.at + sp.token.length;
        });
        html += hl(raw.slice(pos));
        const indent = (raw.match(/^\s*/) || [''])[0].length;
        return `<div class="ks-line" data-len="${len}" data-indent="${indent}" data-raw="${esc(raw)}"${on.length ? ` data-dramaturgy-in="${on.join(' ')}"` : ''}${perLine ? st('typeline') : ''}><span class="ks-no">${q + 1}</span><span class="ks-txt"><code>${html || ' '}</code><i class="ks-cur" aria-hidden="true"></i></span></div>`;
      }).join('');
      const fn = (String(sl.text || '').match(/^\s*(?:def|function|class)\s+([A-Za-z_]\w*)/m) || [])[1];
      const py = /^\s*(def |class |import |from \S+ import)/m.test(String(sl.text || ''));
      const file = (fn || 'exempel') + (py ? '.py' : '.js');
      const top = 300, winTop = top, codeTop = winTop + 64 + 22;
      const notes = marks.map((mk, j) => `<aside class="ks-note"${T(j)} style="top:${codeTop + (mk.line - 1) * lh + lh / 2}px"><b>${fmt(mk.text || `Rad ${mk.line}`)}</b>${mk.result ? `<p>${fmt(mk.result)}</p>` : ''}</aside>`).join('');
      let cues = '';
      if (steps && marks.length) {
        marks.forEach((mk, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="ks-stage" style="--lh:${lh}px;--fs:${fs}px"><div class="ks-win" style="top:${winTop}px;height:${64 + 44 + L2 * lh}px"><div class="ks-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(file)}</span></div>` +
        `<div class="ks-code${perLine ? ' per-line' : ''}"${perLine ? '' : A('typecode', 350)}>${rowsHtml}</div></div>${notes}</div>` + cues;
      cls = plain(title).length > 44 ? 'fl-long' : '';
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps && marks.length ? 'overview' : 'restored'}"${steps && marks.length ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'sokning': {
      /* En sökalgoritm arbetar i en graf eller ett träd. Läget frontier visar algoritmstegen, frontiern och
         vilka noder som är utforskade; varje klick är ett steg. Läget vandring följer DFS eller BFS nod för nod.
         Läget övning visar ett eller flera träd med markerade mål och låter facit klickas fram. */
      const { cfg, notes, rows } = sokSplit(sl.items);
      const algo = sokAlgo(cfg['algoritm']) === 'dfs' ? 'dfs' : 'bfs';
      const mode = /övning|ovning/i.test(cfg['läge'] || '') ? 'ovning' : /vandr|genomg/i.test(cfg['läge'] || '') ? 'vandring' : 'frontier';
      const uid = 'u' + hash((sl.id || '') + i + L);
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      const IN = arr => arr.length ? ` data-dramaturgy-in="${arr.join(' ')}"` : '';
      let css = '', svg = '', html = '', cues = '', nSteps = 0;
      /* Ritar en graf i en ruta och returnerar nodernas lägen i px. */
      const drawGraph = (G, box, cls) => {
        const cols = G.tree ? G.leaves : 4, rows_ = G.tree ? G.levels : 4;
        const r = Math.round(Math.max(18, Math.min(40, box.w / cols * .3, box.h / Math.max(2, rows_) * .26)));
        const P = G.nodes.map(n => [box.x + r + n.nx * (box.w - 2 * r), box.y + r + n.ny * (box.h - 2 * r)]);
        return { r, P };
      };
      const edgeD = (P, a, b, r) => { const [x1, y1] = P[a], [x2, y2] = P[b], d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d; return `M${(x1 + ux * r).toFixed(1)} ${(y1 + uy * r).toFixed(1)} L${(x2 - ux * (r + 6)).toFixed(1)} ${(y2 - uy * (r + 6)).toFixed(1)}`; };
      const nodeSvg = (G, P, r, j, layers, goals, extraCls) => {
        const n = G.nodes[j], [x, y] = P[j], fs = Math.round(r * .82);
        return `<g class="sk-n${goals.has(j) ? ' goal' : ''}${extraCls || ''}"><circle class="sk-c" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>` + layers +
          `<text x="${x.toFixed(1)}" y="${(y + fs * .35).toFixed(1)}" text-anchor="middle" style="font-size:${fs}px">${esc(plain(n.name))}</text></g>`;
      };
      const marker = `<defs><marker id="skm${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="sk-arrow" d="M0 0 L10 5 L0 10 z"/></marker></defs>`;

      if (mode === 'frontier') {
        const G = sokGraph(rows), goals = sokGoals(G, cfg['mål']);
        const start = cfg['start'] ? (G.nodes.find(n => plain(n.name).toLowerCase() === plain(cfg['start']).toLowerCase()) || G.nodes[0] || {}).i : 0;
        const S = G.nodes.length ? sokTrace(G, algo, goals, start) : [];
        /* - takt: algoritmen först ger två klick per steg: först tänds steget i algoritmen, sedan rör sig grafen och kön.
           at(k) är klicket då steg k animeras, keep() låter ett läge stå kvar över nästa stegs algoritmklick och
           lineAt() tänder algoritmraden på båda klicken. */
        const split = /algoritm/i.test(cfg['takt'] || '');
        const at = k => split ? 2 * k + 1 : k;
        const keep = ks => split ? ks.flatMap(k => k + 1 < S.length ? [2 * k + 1, 2 * k + 2] : [2 * k + 1]) : ks;
        const lineAt = ks => split ? ks.flatMap(k => [2 * k, 2 * k + 1]) : ks;
        nSteps = split ? 2 * S.length : S.length;
        const box = { x: 1020, y: 300, w: 756, h: 500 }, { r, P } = drawGraph(G, box);
        const name = j => esc(plain(G.nodes[j].name));
        const fin = S[S.length - 1] || { done: [], path: [] }, finPath = new Set(fin.path || []);
        G.edges.forEach(([a, b]) => {
          const onPath = S.map((s, j) => (s.path || []).includes(a) && (s.path || []).includes(b) && Math.abs(s.path.indexOf(a) - s.path.indexOf(b)) === 1 ? j : -1).filter(j => j >= 0);
          svg += `<path class="sk-e" d="${edgeD(P, a, b, r)}" marker-end="url(#skm${uid})"/><path class="sk-ep${onPath.length ? ' fin' : ''}" d="${edgeD(P, a, b, r)}" pathLength="1"${IN(keep(onPath))}/>`;
        });
        G.nodes.forEach((n, j) => {
          const fr = [], cu = [], dn = [], pa = [];
          S.forEach((s, k) => { if (s.fr.includes(j)) fr.push(k); if (s.cur === j) cu.push(k); if (s.done.includes(j)) dn.push(k); if ((s.path || []).includes(j)) pa.push(k); });
          const [x, y] = P[j];
          const layers = `<circle class="sk-dn${fin.done.includes(j) ? ' fin' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"${IN(keep(dn))}/>` +
            `<circle class="sk-fr" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 7}"${IN(keep(fr))}/>` +
            `<circle class="sk-cu${fin.cur === j ? ' fin' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 12}"${IN(keep(cu))}/>` +
            `<circle class="sk-pa${finPath.has(j) ? ' fin' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"${IN(keep(pa))}/>`;
          svg += nodeSvg(G, P, r, j, layers, goals);
          if (goals.has(j)) html += `<p class="sk-goaltag" style="left:${Math.round(x - 60)}px;top:${Math.round(y + r + 8)}px">Mål</p>`;
        });
        /* Algoritmen till vänster, frontiern under. */
        const stack = algo === 'dfs', AL = [
          'Lägg startnoden i kön',
          'Är kön tom? Då finns ingen lösning.',
          'Ta ut en nod ur kön',
          'Är noden målet? Då är lösningen hittad.',
          'Utforska noden: lägg dess barn i kön'
        ], LINE = { start: 0, fail: 1, take: 2, goal: 3, add: 4 };
        /* - algoritmen: dold tar bort stegen till vänster; den skrivna raden tar då deras plats.
           - kötyp: dold döljer BFS/DFS och köns namn, till exempel innan köerna har gåtts igenom. */
        const showAlg = !/dold|nej/i.test(cfg['algoritmen'] || ''), showKind = !/dold|nej/i.test(cfg['kötyp'] || '');
        if (showAlg) html += `<div class="sk-alg"><p class="sk-algh"><b>Algoritmen</b>${showKind ? `<span>${stack ? 'DFS · stack' : 'BFS · FIFO-kö'}</span>` : ''}</p><ol>` +
          AL.map((t, q) => `<li class="l${q}${q === 3 ? ' goalline' : ''}"${IN(lineAt(S.map((s, k) => LINE[s.kind] === q ? k : -1).filter(k => k >= 0)))}>${t}</li>`).join('') +
          `</ol></div>`;
        /* Frontiern under algoritmen: en liggande kö för BFS, en stående stack för DFS. */
        const CH = stack ? 64 : 72, GAP = stack ? 10 : 12, FX = 144, FY = stack ? 654 : 668;
        html += stack
          ? `<div class="sk-lane stack" style="left:${FX}px;top:${FY}px;width:${CH + 28}px;height:${4 * (CH + GAP) + 44}px"><p class="sk-lanel">${showKind ? 'Kö · stack' : 'Kö'}</p><span class="sk-io">↕ in och ut</span></div>`
          : `<div class="sk-lane fifo" style="left:${FX}px;top:${FY}px;width:800px;height:${CH + 28}px"><p class="sk-lanel">${showKind ? 'FIFO-kö' : 'Kö'}</p><span class="sk-io l">← ut</span><span class="sk-io r">← in</span></div>`;
        const CX = stack ? 440 : 144, CY = stack ? 700 : 858, EX = stack ? 440 : 340, EY = stack ? 860 : 866, ES = 52, per = 8;
        html += `<p class="sk-lbl" style="left:${CX}px;top:${CY - 36}px">Utforskas nu</p><div class="sk-curbox" style="left:${CX}px;top:${CY}px;width:${CH + 16}px;height:${CH + 16}px"></div>` +
          `<p class="sk-lbl" style="left:${EX}px;top:${EY - 44}px">Utforskade</p>`;
        const slotFr = q => stack ? [FX + 14, FY + 14 + (3 - Math.min(q, 3)) * (CH + GAP) + (q > 3 ? -(q - 3) * 18 : 0)] : [FX + 14 + q * (CH + GAP), FY + 14];
        const slotCur = [CX + 8, CY + 8], slotDone = q => [EX + (q % per) * (ES + 8), EY + Math.floor(q / per) * (ES + 8)];
        const rule = (sel, [x, y], kind) => `${sel}{left:${Math.round(x)}px;top:${Math.round(y)}px;opacity:1;transform:none;${kind === 'cur' ? 'background:var(--accent);color:var(--bg);border-color:var(--accent);box-shadow:0 0 0 8px var(--hl),0 0 38px var(--hl)' : kind === 'done' ? `width:${ES}px;height:${ES}px;font-size:25px;border-radius:13px;opacity:.75` : ''}}`;
        G.nodes.forEach((n, j) => { const [x, y] = P[j]; css += `.${uid} .sk-ch.n${j}{left:${Math.round(x - CH / 2)}px;top:${Math.round(y - CH / 2)}px;width:${CH}px;height:${CH}px;font-size:${Math.round(CH * .47)}px}`; html += `<b class="sk-ch n${j}${goals.has(j) ? ' goal' : ''}">${name(j)}</b>`; });
        const place = (s, pre) => {
          let out = '';
          s.fr.forEach((j, q) => { out += rule(`${pre} .sk-ch.n${j}`, slotFr(stack ? q : q), ''); });
          if (s.cur >= 0) out += rule(`${pre} .sk-ch.n${s.cur}`, slotCur, 'cur');
          s.done.filter(j => j !== s.cur).forEach((j, q) => { out += rule(`${pre} .sk-ch.n${j}`, slotDone(q), 'done'); });
          return out;
        };
        S.forEach((s, k) => { css += place(s, `.${uid}[data-dramaturgy-focus="${at(k)}"]`); if (split && k + 1 < S.length) css += place(s, `.${uid}[data-dramaturgy-focus="${2 * k + 2}"]`); });
        if (S.length) css += place(S[S.length - 1], `.${uid}[data-dramaturgy-state="restored"]`);
        /* Status: vad som händer i varje steg, med lärarens egna kommentarer. */
        const kort = /kort/i.test(cfg['berättelse'] || ''), onlyGoal = /mål/i.test(cfg['berättelse'] || '');
        const saidShort = s => s.kind === 'start' ? '' : s.kind === 'take' ? `Är ${name(s.cur)} målet? Nej.` :
          s.kind === 'add' ? (showAlg ? '' : s.added.length ? `${sokList(s.added.map(name))} läggs i kön.` : 'Inga nya noder.') :
          s.kind === 'goal' ? `Är ${name(s.cur)} målet? Ja! Vägen: ${s.path.map(name).join(' → ')}.` : 'Kön är tom. Ingen lösning.';
        const said = s => kort ? saidShort(s) : s.kind === 'start' ? `${name(s.added[0])} läggs i kön.` : s.kind === 'take' ? `${name(s.cur)} tas ut ur kön. Är det målet? Nej.` :
          s.kind === 'add' ? (s.added.length ? `${name(s.cur)} utforskas. ${sokList(s.added.map(name))} läggs i kön.` : `${name(s.cur)} utforskas. Inga nya noder att lägga till.`) :
          s.kind === 'goal' ? `${name(s.cur)} tas ut ur kön. Det är målet! Vägen: ${s.path.map(name).join(' → ')}.` : 'Kön är tom. Det finns ingen lösning.';
        html += (showAlg ? `<div class="sk-status" style="left:${box.x}px;top:${box.y + box.h + 22}px;width:${box.w}px">` : `<div class="sk-status sk-big" style="left:144px;top:300px;width:800px">`) +
          (sl.text ? `<p class="sk-say sk-intro">${fmt(sl.text)}</p>` : '') +
          S.map((s, k) => { const t = onlyGoal && s.kind !== 'goal' && s.kind !== 'fail' ? '' : said(s); return `<div class="sk-say"${T(at(k))}>${t ? `<p class="say-term">${t}</p>` : ''}${notes[k + 1] ? `<p class="sk-note">${fmt(notes[k + 1])}</p>` : ''}</div>`; }).join('') +
          (sl.conclusion ? `<p class="sk-say sk-end">${fmt(sl.conclusion)}</p>` : '') + `</div>`;
      } else if (mode === 'vandring') {
        const G = sokGraph(rows), W = G.nodes.length ? sokWalk(G, algo, 0) : [];
        nSteps = W.length;
        const box = { x: 144, y: 300, w: 1632, h: 560 }, { r, P } = drawGraph(G, box);
        const first = {}; W.forEach((n, k) => { if (!(n in first)) first[n] = k; });
        const edgeAt = {}; W.forEach((n, k) => { if (k) { const a = W[k - 1], key = Math.min(a, n) + '-' + Math.max(a, n); if (!(key in edgeAt)) edgeAt[key] = k; } });
        G.edges.forEach(([a, b]) => {
          const key = Math.min(a, b) + '-' + Math.max(a, b), k0 = edgeAt[key], on = k0 == null ? [] : W.map((_, k) => k >= k0 ? k : -1).filter(k => k >= 0);
          svg += `<path class="sk-e" d="${edgeD(P, a, b, r)}" marker-end="url(#skm${uid})"/><path class="sk-ep walk${k0 != null ? ' fin' : ''}" d="${edgeD(P, a, b, r)}" pathLength="1"${IN(on)}/>`;
        });
        G.nodes.forEach((n, j) => {
          const [x, y] = P[j], seen = first[j] == null ? [] : W.map((_, k) => k >= first[j] ? k : -1).filter(k => k >= 0);
          const layers = `<circle class="sk-dn${first[j] != null ? ' fin' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"${IN(seen)}/>`;
          svg += nodeSvg(G, P, r, j, layers, new Set());
          if (first[j] != null) html += `<span class="sk-num${first[j] != null ? ' fin' : ''}" style="left:${Math.round(x + r * .62)}px;top:${Math.round(y - r * 1.25)}px"${IN(seen)}>${Object.keys(first).map(Number).sort((a, b) => first[a] - first[b]).indexOf(j) + 1}</span>`;
        });
        html += `<i class="sk-cursor" style="width:${2 * r + 26}px;height:${2 * r + 26}px"></i>`;
        W.forEach((n, k) => { const [x, y] = P[n]; css += `.${uid}[data-dramaturgy-focus="${k}"] .sk-cursor{left:${Math.round(x - r - 13)}px;top:${Math.round(y - r - 13)}px;opacity:1}`; });
        const nm = j => esc(plain(G.nodes[j].name));
        html += `<div class="sk-status wide" style="left:144px;top:${box.y + box.h + 40}px;width:1632px">` + (sl.text ? `<p class="sk-say sk-intro">${fmt(sl.text)}</p>` : '') +
          W.map((n, k) => `<div class="sk-say"${T(k)}><p class="say-term">${first[n] === k ? `Utforskar ${nm(n)}.` : `Inga fler nya grannar. Backar till ${nm(n)}.`}</p>${notes[k + 1] ? `<p class="sk-note">${fmt(notes[k + 1])}</p>` : ''}</div>`).join('') +
          (sl.conclusion ? `<p class="sk-say sk-end">${fmt(sl.conclusion)}</p>` : '') + `</div>`;
      } else {
        /* Övning: ett till tre träd bredvid varandra. Tre klick per träd: trädet lyfts fram, ordningen, sedan vägen. */
        const panels = []; let cur = null;
        rows.forEach(rw => { if (rw.key === 'uppgift') { const p = rw.v.split('|').map(s => s.trim()); cur = { name: p[0] || '', goal: p[1] || cfg['mål'] || '', rows: [] }; panels.push(cur); } else if (rw.t != null) { if (!cur) { cur = { name: '', goal: cfg['mål'] || '', rows: [] }; panels.push(cur); } cur.rows.push(rw); } });
        const np = Math.min(3, panels.length), gap = 70, pw = np ? (1632 - gap * (np - 1)) / np : 0;
        panels.slice(0, 3).forEach((pn, q) => {
          const G = sokGraph(pn.rows), goals = sokGoals(G, pn.goal), S = sokTrace(G, algo, goals, 0);
          const order = S.filter(s => s.kind === 'take' || s.kind === 'goal').map(s => s.cur), last = S[S.length - 1], path = last && last.kind === 'goal' ? last.path : [];
          const kh = 3 * q, k0 = kh + 1, k1 = kh + 2, box = { x: 144 + q * (pw + gap), y: 380, w: pw, h: 400 }, { r, P } = drawGraph(G, box);
          const upTo = k => Array.from({ length: 3 * np }, (_, t) => t).filter(t => t >= k);
          const nm = j => esc(plain(G.nodes[j].name));
          svg += `<g class="sk-panel"${IN([kh, k0, k1])} data-p="${q}"><rect class="sk-pbg" x="${Math.round(box.x - 28)}" y="300" width="${Math.round(pw + 56)}" height="630" rx="30"/>`;
          G.edges.forEach(([a, b]) => { const on = path.includes(a) && path.includes(b) && Math.abs(path.indexOf(a) - path.indexOf(b)) === 1; svg += `<path class="sk-e" d="${edgeD(P, a, b, r)}" marker-end="url(#skm${uid})"/><path class="sk-ep${on ? ' fin' : ''}" d="${edgeD(P, a, b, r)}" pathLength="1"${on ? IN(upTo(k1)) : ''}/>`; });
          G.nodes.forEach((n, j) => { const [x, y] = P[j], onP = path.includes(j); svg += nodeSvg(G, P, r, j, `<circle class="sk-pa${onP ? ' fin' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"${onP ? IN(upTo(k1)) : ''}/>`, goals); });
          svg += `</g>`;
          const bs = Math.round(Math.max(22, Math.min(34, r * 1.05)));
          html += `<div class="sk-pset"${IN([kh, k0, k1])}>`;
          order.forEach((j, o) => { const [x, y] = P[j]; html += `<span class="sk-num fin" style="left:${Math.round(x + r * .5)}px;top:${Math.round(y - r - bs * .55)}px;--d:${o};min-width:${bs}px;height:${bs}px;font-size:${Math.round(bs * .52)}px"${IN(upTo(k0))}>${o + 1}</span>`; });
          html += `<p class="sk-pname" style="left:${Math.round(box.x)}px;top:320px;width:${Math.round(pw)}px">${fmt(pn.name)}${goals.size ? ` <span>mål ${sokList([...new Set([...goals].map(nm))])}</span>` : ''}</p>` +
            `<div class="sk-ans" style="left:${Math.round(box.x)}px;top:820px;width:${Math.round(pw)}px"><p class="a"${IN(upTo(k0))}><b>a)</b> ${order.map(nm).join(', ')}</p><p class="b"${IN(upTo(k1))}><b>b)</b> ${path.length ? path.map(nm).join(', ') : 'Ingen väg'}</p></div></div>`;
        });
        nSteps = 3 * np;
        if (sl.text) html += `<p class="sk-lead">${fmt(sl.text)}</p>`;
      }
      if (steps) {
        for (let k2 = 0; k2 < nSteps; k2++) { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${k2}"${s} aria-hidden="true"></span>`; }
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = `<style>${css}</style>` + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="sk-stage sk-${mode}"${A(anim(ba, 'fade'), 150)}><svg class="sk-svg" viewBox="0 0 1920 1080" aria-hidden="true">${marker}${svg}</svg>${html}</div>` + cues;
      cls = uid + (plain(title).length > 44 ? ' fl-long' : '');
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'rutnat': {
      /* Sökning i ett rutnät. Utforskade rutor färgas, frontiern ringas in, den aktuella rutan lyser.
         BFS går en nivå per klick, övriga algoritmer en ruta per klick. Sista steget ritar vägen. */
      const { cfg, notes, rows } = sokSplit(sl.items), uid = 'u' + hash((sl.id || '') + i + L);
      /* En algoritm, eller två bredvid varandra i samma labyrint: "algoritm: bfs, dfs". */
      const algos = String(cfg['algoritm'] || 'bfs').split(/\s*(?:,|\boch\b|\bmot\b|\bvs\b)\s*/i).filter(Boolean).slice(0, 2).map(sokAlgo);
      const dual = algos.length > 1, takt = String(cfg['takt'] || ''), chunk = Math.max(1, parseInt(takt, 10) || 1);
      const grid = rows.filter(r => r.t != null && /^[#.AB]+$/i.test(r.t.replace(/\s+/g, ''))).map(r => r.t.replace(/\s+/g, '').toUpperCase()).slice(0, 14);
      const nums = /g\s*\+\s*h/i.test(cfg['siffror'] || '') ? 'gh' : /^h$|avst|manhattan/i.test((cfg['siffror'] || '').trim()) ? 'h' : '';
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`, IN = arr => arr.length ? ` data-dramaturgy-in="${arr.join(' ')}"` : '';
      let svg = '', html = '', cues = '', nSteps = 0;
      const runs = grid.length ? algos.map(algo => {
        const res = rnSearch(grid, algo); if (!res) return null;
        const level = algo === 'bfs' && !dual && !/ruta|\d/.test(takt), ord = res.order.slice(1), groups = [];
        if (level) ord.forEach((o, j) => { (groups[o.g - 1] = groups[o.g - 1] || []).push(j + 1); });
        else for (let j = 0; j < ord.length; j += chunk) groups.push(Array.from({ length: Math.min(chunk, ord.length - j) }, (_, q) => j + q + 1));
        return { algo, res, level, G2: groups.filter(Boolean) };
      }).filter(Boolean) : [];
      if (runs.length) {
        const nG = Math.max(...runs.map(r => r.G2.length)), anyFound = runs.some(r => r.res.found), pathStep = anyFound ? nG : -1;
        nSteps = nG + (anyFound ? 1 : 0);
        const all = n => Array.from({ length: nSteps }, (_, t) => t).filter(n);
        runs.forEach((run, ri) => {
          const { res, G2 } = run, { R, C, at, key } = res, ord = res.order.slice(1);
          const stepOf = {}; G2.forEach((g, s) => g.forEach(j => { stepOf[key(res.order[j].p)] = s; }));
          const frAt = s => { const lastJ = G2[Math.min(s, G2.length - 1)].slice(-1)[0]; return res.frontier[Math.min(lastJ, res.frontier.length - 1)] || new Set(); };
          const box = dual ? { x: 144 + ri * 856, y: 392, w: 776, h: 530 } : { x: 144, y: 300, w: 1140, h: 680 };
          const cs = Math.floor(Math.min(box.w / C, box.h / R)), ox = box.x + Math.round((box.w - cs * C) / 2), oy = box.y + Math.round((box.h - cs * R) / 2);
          /* Spelplanen: en ram runt hela rutnätet, sammanhängande väggar och golvet som rutor. */
          let ends = '';
          const wallSet = new Set(), pad = Math.round(Math.max(10, cs * .2));
          svg += `<rect class="rn-board" x="${ox - pad}" y="${oy - pad}" width="${cs * C + 2 * pad}" height="${cs * R + 2 * pad}" rx="${pad + Math.round(cs * .12)}"/>`;
          for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
            const x = ox + c * cs, y = oy + r * cs, ch = at(r, c), k2 = r * C + c, rx = Math.round(cs * .12);
            if (ch === '#') { wallSet.add(k2); continue; }
            svg += `<rect class="rn-floor" x="${x + 2}" y="${y + 2}" width="${cs - 4}" height="${cs - 4}" rx="${rx}"/>`;
            const s0 = stepOf[k2], ex = s0 == null ? [] : all(t => t >= s0);
            const fr = all(t => t < G2.length && frAt(t).has(k2) && !(s0 != null && t >= s0));
            if (ch !== 'A') svg += `<rect class="rn-ex${s0 != null ? ' fin' : ''}" x="${x + 2}" y="${y + 2}" width="${cs - 4}" height="${cs - 4}" rx="${rx}"${IN(ex)}/>` +
              `<rect class="rn-fr" x="${x + 6}" y="${y + 6}" width="${cs - 12}" height="${cs - 12}" rx="${Math.round(cs * .1)}"${IN(fr)}/>` +
              (s0 != null ? `<rect class="rn-cu" x="${x + 2}" y="${y + 2}" width="${cs - 4}" height="${cs - 4}" rx="${rx}"${IN([s0])}/>` : '');
            const o = ord.find(q => q.p[0] === r && q.p[1] === c), fs = Math.round(cs * (nums === 'gh' ? .26 : .3));
            if (ch === 'A' || ch === 'B') ends += `<rect class="rn-${ch === 'A' ? 'start' : 'goal'}" x="${x + 8}" y="${y + 8}" width="${cs - 16}" height="${cs - 16}" rx="${rx}"/><text class="rn-ab" x="${x + cs / 2}" y="${y + cs / 2 + cs * .15}" text-anchor="middle" style="font-size:${Math.round(cs * .42)}px">${ch}</text>`;
            else if (nums === 'h') svg += `<text class="rn-num${s0 != null ? ' fin' : ''}" x="${x + cs / 2}" y="${y + cs / 2 + fs * .36}" text-anchor="middle" style="font-size:${fs}px"${IN(ex)}>${res.h([r, c])}</text>`;
            else if (nums === 'gh' && o) svg += `<text class="rn-num gh fin" x="${x + cs / 2}" y="${y + cs / 2 + fs * .36}" text-anchor="middle" style="font-size:${fs}px"${IN(ex)}><tspan class="g">${o.g}</tspan>+<tspan class="h">${o.h}</tspan></text>`;
          }
          /* Väggarna blir en sammanhängande form: varje vägg ett rundat block, broar till grannväggar och fyllda
             mittpunkter i 2 × 2-block. Formen ritas tre gånger: framkanten nedflyttad, en ljus kant och ytan. */
          const m = Math.max(3, cs * .07), wr = Math.max(4, cs * .16), dep = Math.max(3, cs * .08), lip = Math.max(1.5, cs * .025), f1 = v => v.toFixed(1);
          const rrect = (x, y, w, h, r) => `M${f1(x + r)} ${f1(y)}H${f1(x + w - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w)} ${f1(y + r)}V${f1(y + h - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w - r)} ${f1(y + h)}H${f1(x + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x)} ${f1(y + h - r)}V${f1(y + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + r)} ${f1(y)}Z`;
          const rect = (x, y, w, h) => `M${f1(x)} ${f1(y)}H${f1(x + w)}V${f1(y + h)}H${f1(x)}Z`;
          const isW = (r, c) => r >= 0 && c >= 0 && r < R && c < C && wallSet.has(r * C + c);
          let wd = '';
          wallSet.forEach(k2 => {
            const r = Math.floor(k2 / C), c = k2 % C, x = ox + c * cs, y = oy + r * cs;
            wd += rrect(x + m, y + m, cs - 2 * m, cs - 2 * m, wr);
            if (isW(r, c + 1)) wd += rect(x + cs / 2, y + m, cs, cs - 2 * m);
            if (isW(r + 1, c)) wd += rect(x + m, y + cs / 2, cs - 2 * m, cs);
            if (isW(r, c + 1) && isW(r + 1, c) && isW(r + 1, c + 1)) wd += rect(x + cs / 2, y + cs / 2, cs, cs);
          });
          if (wd) svg += `<g class="rn-walls"><path class="rn-wall-side" d="${wd}" transform="translate(0 ${f1(dep)})"/><path class="rn-wall-lip" d="${wd}"/><path class="rn-wall" d="${wd}" transform="translate(0 ${f1(lip)})"/></g>`;
          if (res.found) {
            const pts = res.path.map(k2 => [ox + (k2 % C) * cs + cs / 2, oy + Math.floor(k2 / C) * cs + cs / 2]);
            svg += `<polyline class="rn-path fin" points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" pathLength="1"${IN([pathStep])}/>`;
          }
          svg += ends;
          if (dual) {
            /* Namn och räknare ovanför varje rutnät. */
            const count = s => G2.slice(0, Math.min(s, G2.length - 1) + 1).reduce((a, g) => a + g.length, 0);
            html += `<div class="rn-head" style="left:${box.x}px;width:${box.w}px;top:${oy - pad - 96}px"><p class="rn-name">${esc(SOK_NAME[run.algo])}</p><div class="rn-count">` +
              `<span class="rn-c0">Redo att söka</span>` +
              Array.from({ length: nSteps }, (_, s) => `<span${IN([s])}>${s === pathStep && res.found ? `Vägen: <b>${res.path.length - 1} steg</b>` : `Utforskade rutor: ${count(s)}`}</span>`).join('') +
              (res.found ? `<span class="rn-cfin">Vägen: <b>${res.path.length - 1} steg</b> · ${ord.length} rutor utforskade</span>` : '') + `</div></div>`;
          }
        });
        if (dual) {
          html += `<div class="rn-foot">` + (sl.text ? `<p class="rn-say rn-intro">${fmt(sl.text)}</p>` : '') +
            Array.from({ length: nSteps }, (_, s) => notes[s + 1] ? `<div class="rn-say"${T(s)}><p class="sk-note">${fmt(notes[s + 1])}</p></div>` : `<i${T(s)}></i>`).join('') +
            (sl.conclusion ? `<p class="rn-say rn-end">${fmt(sl.conclusion)}</p>` : '') + `</div>`;
        } else {
          const { algo, res, level, G2 } = runs[0], key = res.key;
          const onlyEnd = /slut|sista/i.test(cfg['berättelse'] || ''), tag = SOK_NAME[algo];
          const say = s => {
            if (s === pathStep) return `Vägen från A till B: ${res.path.length - 1} steg.`;
            const js = G2[s], o = res.order[js[js.length - 1]], hit = res.T && js.some(j => key(res.order[j].p) === key(res.T));
            const base = level ? `Nivå ${o.g}: ${js.length} ${js.length === 1 ? 'ny ruta' : 'nya rutor'}.` : algo === 'girig' ? `Lägst uppskattad kostnad i kön: ${o.h}.` : algo === 'astar' ? `Lägst f i kön: ${o.g} + ${o.h} = ${o.g + o.h}.` : `Utforskade rutor: ${js[js.length - 1]}.`;
            if (onlyEnd && !notes[s + 1]) return hit ? `Målet B är hittat! Utforskade rutor: ${js[js.length - 1]}.` : '';
            return base + (hit ? ' Målet B är hittat!' : '');
          };
          html += `<div class="rn-side"><p class="rn-tag">${esc(tag)}</p>` + (sl.text ? `<p class="rn-lead">${fmt(sl.text)}</p>` : '') +
            `<div class="rn-says">` + Array.from({ length: nSteps }, (_, s) => `<div class="rn-say"${T(s)}>${say(s) ? `<p class="say-term">${say(s)}</p>` : ''}${notes[s + 1] ? `<p class="sk-note">${fmt(notes[s + 1])}</p>` : ''}</div>`).join('') +
            (sl.conclusion ? `<p class="rn-say rn-end">${fmt(sl.conclusion)}</p>` : '') + `</div></div>`;
        }
      }
      if (steps) {
        for (let k2 = 0; k2 < nSteps; k2++) { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${k2}"${s} aria-hidden="true"></span>`; }
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="rn-stage"${A(anim(ba, 'fade'), 150)}><svg class="rn-svg" viewBox="0 0 1920 1080" aria-hidden="true">${svg}</svg>${html}</div>` + cues;
      cls = uid + (plain(title).length > 44 ? ' fl-long' : '');
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'ko': {
      /* Två eller tre köer sida vid sida får samma element. En kö i taget: först läggs elementen in (ett klick),
         sedan är varje "ut" ett klick. Det som tas ut hamnar på en rad under kön, så ordningen står kvar och
         kan jämföras med nästa kö. Med takt: samtidigt gör alla köer samma steg på en gång. */
      const { cfg, notes, rows } = sokSplit(sl.items), uid = 'u' + hash((sl.id || '') + i + L);
      const lanes = rows.filter(r => r.key === 'kö').slice(0, 3).map(r => {
        const p = r.v.split('|').map(s => s.trim()), t = (p[0] || '').toLowerCase();
        return { type: /lifo|stack/.test(t) ? 'lifo' : /prio/.test(t) ? 'prio' : 'fifo', name: p[1] || p[0] || '', sub: p[2] || '', code: p[3] || '' };
      });
      const ops = rows.filter(r => r.key === 'in' || r.key === 'ut').slice(0, 12).map(r => { if (r.key === 'ut') return { ut: true }; const m = r.v.match(/^(.+?)(?:\s+(-?\d+))?$/); return { name: (m && m[1] || r.v).trim(), prio: m && m[2] != null ? +m[2] : null }; });
      const items = []; ops.forEach(o => { if (!o.ut) { o.id = items.length; items.push(o); } });
      const together = /samtid|alla|på en gång/i.test(cfg['takt'] || '');
      const n = Math.max(1, lanes.length), gap = 56, cw = (1632 - gap * (n - 1)) / n, CH = 80, SP = 92;
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      const nm = o => esc(plain(o.name));
      let css = '', html = '', cues = '';
      const pos = (l, q, x0) => l.type === 'lifo' ? [x0 + cw / 2 - CH / 2, 830 - 14 - CH - q * SP] : [x0 + 16 + q * SP, 614];
      const outPos = (q, x0) => [x0 + q * SP, 904];
      /* Klicken: vilka köer och vilka steg varje klick gäller. */
      const plan = [];
      if (together) ops.forEach((o, s) => plan.push({ lanes: lanes.map((_, li) => li), ops: [s] }));
      else lanes.forEach((l, li) => { for (let j = 0; j < ops.length;) { const g = []; if (ops[j].ut) g.push(j++); else while (j < ops.length && !ops[j].ut) g.push(j++); plan.push({ lanes: [li], ops: g }); } });
      const state = lanes.map(() => ({ q: [], outs: [], last: null, fresh: [] }));
      const take = (l, s) => { if (!s.q.length) return null; const idx = l.type === 'lifo' ? s.q.length - 1 : l.type === 'prio' ? s.q.reduce((b, it, j) => (it.prio ?? 0) < (s.q[b].prio ?? 0) ? j : b, 0) : 0; const it = s.q.splice(idx, 1)[0]; s.outs.push(it); return it; };
      const HOT = 'background:var(--accent);color:var(--bg);border-color:var(--accent);box-shadow:0 0 0 8px var(--hl),0 0 40px var(--hl)';
      const place = (pre, li, s, hot) => {
        const l = lanes[li], x0 = 144 + li * (cw + gap); let out = '';
        s.q.forEach((it, q) => { const [x, y] = pos(l, q, x0), f = hot ? s.fresh.indexOf(it.id) : -1; out += `${pre} .ko-ch.l${li}.i${it.id}{left:${Math.round(x)}px;top:${Math.round(y)}px;opacity:1;transform:none${f > 0 ? `;transition-delay:${(f * .32).toFixed(2)}s` : ''}}`; });
        s.outs.forEach((it, q) => { const [x, y] = outPos(q, x0); out += `${pre} .ko-ch.l${li}.i${it.id}{left:${Math.round(x)}px;top:${Math.round(y)}px;opacity:1;transform:none;${hot && it === s.last ? HOT : 'border-color:color-mix(in srgb,var(--accent) 35%,var(--line))'}}`; });
        return out;
      };
      const says = [], quiet = /dold|nej/i.test(cfg['berättelse'] || '');
      plan.forEach((P, t) => {
        P.lanes.forEach(li => {
          const s = state[li]; s.last = null; s.fresh = [];
          P.ops.forEach(j => { const o = ops[j]; if (o.ut) s.last = take(lanes[li], s); else { s.q.push(o); s.fresh.push(o.id); if (lanes[li].type === 'prio') s.q.sort((a, b) => (a.prio ?? 0) - (b.prio ?? 0) || a.id - b.id); } });
        });
        lanes.forEach((l, li) => { css += place(`.${uid}[data-dramaturgy-focus="${t}"]`, li, state[li], P.lanes.includes(li)); });
        const o = ops[P.ops[0]], ins = P.ops.map(j => ops[j]).filter(x => !x.ut);
        if (together) says.push(o.ut ? `Ta ut: ${lanes.map((l, li) => `${esc(plain(l.name))} lämnar ut ${state[li].last ? nm(state[li].last) : 'ingenting'}`).join(', ')}.` : `${nm(o)} läggs in${o.prio != null ? ` med prioritet ${o.prio}` : ''}.`);
        else {
          const l = lanes[P.lanes[0]], s = state[P.lanes[0]], who = `<b>${esc(plain(l.name))}</b>`;
          says.push(o.ut ? (s.last ? `${who} lämnar ut ${nm(s.last)}.` : `${who} är tom.`) :
            `${who}: ${sokList(ins.map(nm))} läggs in${ins.length > 1 ? ' i tur och ordning' : ''}.${l.type === 'prio' && ins.some(x => x.prio != null) ? ' Kön ordnas efter prioritet.' : ''}`);
        }
      });
      lanes.forEach((l, li) => { state[li].last = null; css += place(`.${uid}[data-dramaturgy-state="restored"]`, li, state[li], false); });
      lanes.forEach((l, li) => {
        const x0 = 144 + li * (cw + gap), act = plan.map((P, t) => P.lanes.includes(li) ? t : -1).filter(t => t >= 0);
        const first = act.length ? act[0] : 0, hide = `{opacity:.05}`;
        if (first > 0) css += `.scen .slide.${uid}[data-dramaturgy-state="overview"] .ko-set.kl${li}${hide}` + Array.from({ length: first }, (_, t) => `.scen .slide.${uid}[data-dramaturgy-focus="${t}"] .ko-set.kl${li}${hide}`).join('');
        html += `<div class="ko-set kl${li}"${act.length ? ` data-dramaturgy-in="${act.join(' ')}"` : ''}><div class="ko-frame" aria-hidden="true" style="left:${Math.round(x0 - 22)}px;width:${Math.round(cw + 44)}px"></div><div class="ko-col" style="left:${Math.round(x0)}px;width:${Math.round(cw)}px"><h3>${fmt(l.name)}</h3>${l.sub ? `<p>${fmt(l.sub)}</p>` : ''}${l.code ? `<code>${esc(l.code)}</code>` : ''}</div>` +
          (l.type === 'lifo' ? `<div class="ko-lane lifo" style="left:${Math.round(x0 + cw / 2 - CH / 2 - 14)}px;top:440px;width:${CH + 28}px;height:390px"><span class="ko-io">in och ut ↕</span></div>`
            : `<div class="ko-lane ${l.type}" style="left:${Math.round(x0)}px;top:600px;width:${Math.round(cw)}px;height:${CH + 28}px"><span class="ko-io l">← ut</span><span class="ko-io r">← in</span></div>`) +
          `<p class="ko-out" style="left:${Math.round(x0)}px;top:866px">Ut, i ordning</p>`;
        items.forEach(it => { const [x, y] = l.type === 'lifo' ? [x0 + cw / 2 - CH / 2, 350] : [x0 + cw - CH - 16, 520]; css += `.${uid} .ko-ch.l${li}.i${it.id}{left:${Math.round(x)}px;top:${Math.round(y)}px;width:${CH}px;height:${CH}px}`; html += `<b class="ko-ch l${li} i${it.id}">${esc(plain(it.name))}${l.type === 'prio' && it.prio != null ? `<small>${it.prio}</small>` : ''}</b>`; });
        html += `</div>`;
      });
      html += `<div class="ko-says">` + (sl.text ? `<p class="ko-say ko-intro">${fmt(sl.text)}</p>` : '') + says.map((t, s) => `<div class="ko-say"${T(s)}>${quiet ? '' : `<p class="say-term">${t}</p>`}${notes[s + 1] ? `<p class="sk-note">${fmt(notes[s + 1])}</p>` : ''}</div>`).join('') + (sl.conclusion ? `<p class="ko-say ko-end">${fmt(sl.conclusion)}</p>` : '') + `</div>`;
      if (steps) {
        plan.forEach((P, s2) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${s2}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = `<style>${css}</style>` + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="ko-stage"${A(anim(ba, 'fade'), 150)}>${html}</div>` + cues;
      cls = uid + (plain(title).length > 44 ? ' fl-long' : '');
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'inzoomning': {
      /* Nivåer inuti varandra. Kameran zoomar in en nivå per klick; den yttre nivån glider ut ur bild
         men står kvar i stigen till höger, så man ser hela tiden var man är. Sista klicket zoomar ut. */
      const its = lines(sl.items).slice(0, 5).map(t => { const p = t.replace(/^(- )+/, '').split('|'); return { h: (p[0] || '').trim(), t: p.slice(1).join('|').trim() }; });
      const n = Math.max(1, its.length), F = [600, 640], R0 = 320, q = .46, dir = [Math.cos(.7), Math.sin(.7)];
      const C = [F.slice()], Rr = [R0];
      for (let j = 1; j < n; j++) { const r = Rr[j - 1] * q, off = Rr[j - 1] - r - Rr[j - 1] * .08; Rr.push(r); C.push([C[j - 1][0] + dir[0] * off, C[j - 1][1] + dir[1] * off]); }
      const uid = 'u' + hash((sl.id || '') + i + L);
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      const view = j => { const s = R0 / Rr[j]; return `transform:translate(${(F[0] - s * C[j][0]).toFixed(1)}px,${(F[1] - s * C[j][1]).toFixed(1)}px) scale(${s.toFixed(4)})`; };
      let css = '';
      its.forEach((o, j) => { css += `.${uid}[data-dramaturgy-focus="${j}"] .iz-world{${view(j)}}`; });
      const circles = its.map((o, j) => { const [x, y] = C[j], r = Rr[j], fs = 34 * r / R0;
        return `<g class="iz-lvl d${Math.min(j, 4)}"${T(j)}><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>` +
          `<text x="${(x - .12 * r).toFixed(1)}" y="${(y - .58 * r).toFixed(1)}" text-anchor="middle" style="font-size:${fs.toFixed(2)}px">${esc(plain(o.h))}</text></g>`; }).join('');
      const path = its.map((o, j) => `<li class="iz-step"${T(j)} style="--d:${j}"><i aria-hidden="true"></i><b>${fmt(o.h)}</b></li>`).join('');
      const notes = its.map((o, j) => o.t ? `<p class="iz-note"${T(j)}>${fmt(o.t)}</p>` : '').join('');
      let cues = '';
      if (steps) {
        its.forEach((o, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = `<style>${css}</style>` + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="iz-stage"${A(anim(ba, 'fade'), 150)}><svg class="iz-svg" viewBox="0 0 1920 1080" aria-hidden="true"><g class="iz-world">${circles}</g></svg>` +
        `<div class="iz-side"><ol class="iz-path">${path}</ol><div class="iz-notes">${notes}${sl.conclusion ? `<p class="iz-end">${fmt(sl.conclusion)}</p>` : ''}</div></div></div>` + cues;
      cls = uid + (plain(title).length > 44 ? ' fl-long' : '');
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'fyrfalt': {
      /* Två axlar med var sina poler och saker placerade i fältet. Varje klick lyfter en sak:
         stödlinjer visar var den ligger på båda axlarna och dess fyrdel tonas fram. */
      const ax = { x: ['', ''], y: ['', ''] }, its = [];
      lines(sl.items).forEach(raw => {
        const t = String(raw).replace(/^(- )+/, '').trim(), m = t.match(/^([xy])\s*:\s*(.*)$/i);
        if (m) { const p = m[2].split('|').map(s => s.trim()); ax[m[1].toLowerCase()] = [p[0] || '', p[1] || '']; return; }
        const p = t.split('|').map(s => s.trim()), c = (p[1] || '').match(/(-?\d+(?:[.,]\d+)?)\s+(-?\d+(?:[.,]\d+)?)/);
        if (p[0] && its.length < 8) its.push({ h: p[0], x: c ? Math.max(0, Math.min(100, parseFloat(c[1].replace(',', '.')))) : 50, y: c ? Math.max(0, Math.min(100, parseFloat(c[2].replace(',', '.')))) : 50, t: p.slice(2).join(' | ') });
      });
      const X0 = 144, X1 = 1024, Y0 = 310, Y1 = 950, cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2;
      const px = v => X0 + v / 100 * (X1 - X0), py = v => Y1 - v / 100 * (Y1 - Y0);
      const uid = 'u' + hash((sl.id || '') + i + L);
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      const pole = o => [o.x < 50 ? ax.x[0] : o.x > 50 ? ax.x[1] : '', o.y > 50 ? ax.y[1] : o.y < 50 ? ax.y[0] : ''].filter(Boolean).map(plain).join(' · ');
      let css = '', svg = `<rect class="fy-q q0" x="${X0}" y="${Y0}" width="${cx - X0}" height="${cy - Y0}"/><rect class="fy-q q1" x="${cx}" y="${Y0}" width="${X1 - cx}" height="${cy - Y0}"/><rect class="fy-q q2" x="${X0}" y="${cy}" width="${cx - X0}" height="${Y1 - cy}"/><rect class="fy-q q3" x="${cx}" y="${cy}" width="${X1 - cx}" height="${Y1 - cy}"/>` +
        `<line class="fy-axis" x1="${X0}" y1="${cy}" x2="${X1}" y2="${cy}"/><line class="fy-axis" x1="${cx}" y1="${Y0}" x2="${cx}" y2="${Y1}"/>` +
        `<path class="fy-tip" d="M${X0 + 14} ${cy - 9} L${X0} ${cy} L${X0 + 14} ${cy + 9} M${X1 - 14} ${cy - 9} L${X1} ${cy} L${X1 - 14} ${cy + 9} M${cx - 9} ${Y0 + 14} L${cx} ${Y0} L${cx + 9} ${Y0 + 14} M${cx - 9} ${Y1 - 14} L${cx} ${Y1} L${cx + 9} ${Y1 - 14}"/>`;
      let html = (ax.x[0] ? `<p class="fy-pole" style="left:${X0}px;top:${cy + 18}px">${fmt(ax.x[0])}</p>` : '') + (ax.x[1] ? `<p class="fy-pole r" style="left:${X1 - 300}px;top:${cy + 18}px">${fmt(ax.x[1])}</p>` : '') +
        (ax.y[1] ? `<p class="fy-pole" style="left:${cx + 18}px;top:${Y0 - 6}px">${fmt(ax.y[1])}</p>` : '') + (ax.y[0] ? `<p class="fy-pole b" style="left:${cx + 18}px;top:${Y1 - 22}px">${fmt(ax.y[0])}</p>` : '');
      let notes = '';
      its.forEach((o, j) => {
        const x = px(o.x), y = py(o.y), q = (o.y >= 50 ? 0 : 2) + (o.x >= 50 ? 1 : 0), left = o.x > 72;
        css += `.${uid}[data-dramaturgy-focus="${j}"] .fy-q.q${q}{opacity:1}`;
        svg += `<g class="fy-pt"${T(j)}><line class="fy-guide" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${cy}"/><line class="fy-guide" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${cx}" y2="${y.toFixed(1)}"/><circle class="fy-halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="30"/><circle class="fy-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12"/></g>`;
        html += `<p class="fy-lab${left ? ' l' : ''}"${T(j)} style="${left ? `right:${Math.round(1920 - x + 24)}px` : `left:${Math.round(x + 24)}px`};top:${Math.round(y - 20)}px">${fmt(o.h)}</p>`;
        const where = pole(o);
        notes += `<div class="fy-note"${T(j)}>${where ? `<small>${esc(where)}</small>` : ''}<b>${fmt(o.h)}</b>${o.t ? `<p>${fmt(o.t)}</p>` : ''}</div>`;
      });
      let cues = '';
      if (steps) {
        its.forEach((o, j) => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = `<style>${css}</style>` + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="fy-stage"${A(anim(ba, 'fade'), 150)}><svg class="fy-svg" viewBox="0 0 1920 1080" aria-hidden="true">${svg}</svg>${html}` +
        `<div class="fy-side">${notes}${sl.conclusion ? `<p class="fy-end">${fmt(sl.conclusion)}</p>` : ''}</div></div>` + cues;
      cls = uid + (plain(title).length > 44 ? ' fl-long' : '');
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'vagskal': {
      /* Argument för och emot läggs i var sin skål. Varje klick lägger nästa argument som en vikt,
         och balken tippar efter hur tungt det väger totalt. Sista klicket visar balansen och slutsatsen. */
      const LA = sl.lt || 'För', LB = sl.rt || 'Emot', key = s => plain(s).toLowerCase();
      const its = lines(sl.items).map(raw => {
        const p = String(raw).replace(/^(- )+/, '').split('|').map(s => s.trim());
        const f = key(p[0] || ''), side = f === key(LB) || f === 'h' || f === 'höger' ? 1 : f === key(LA) || f === 'v' || f === 'vänster' ? 0 : -1;
        const w = Math.max(1, Math.min(3, parseInt(p[2], 10) || 1));
        return side < 0 ? null : { side, t: p[1] || '', w };
      }).filter(Boolean);
      const bySide = [its.filter(o => !o.side).slice(0, 3), its.filter(o => o.side).slice(0, 3)];
      const seq = its.filter(o => bySide[o.side].includes(o));
      seq.forEach((o, j) => { o.j = j; });
      const P = [960, 370], Lb = 400, hang = 105, uid = 'u' + hash((sl.id || '') + i + L);
      const tilt = n => { const s = seq.slice(0, n).reduce((a, o) => a + (o.side ? o.w : -o.w), 0); return Math.max(-10, Math.min(10, s * 3.5)); };
      let css = `.${uid}{--vg-a:0deg}.${uid}[data-dramaturgy-state="restored"]{--vg-a:${tilt(seq.length)}deg}`;
      seq.forEach((o, j) => { css += `.${uid}[data-dramaturgy-focus="${j}"]{--vg-a:${tilt(j + 1)}deg}`; });
      const T = j => ` data-dramaturgy-target data-dramaturgy-index="${j}"`;
      const pan = s => {
        const x = P[0] + (s ? Lb : -Lb), y = P[1] + hang;
        const blocks = bySide[s].map((o, q) => { const h = 22 + o.w * 16, bx = x - 96 + q * 66; return `<rect class="vg-w"${T(o.j)} x="${bx}" y="${y - h - 2}" width="58" height="${h}" rx="6"/>`; }).join('');
        return `<g class="vg-pan ${s ? 'r' : 'l'}" style="transform-origin:${x}px ${P[1]}px"><path class="vg-str" d="M${x} ${P[1]} L${x - 120} ${y} M${x} ${P[1]} L${x + 120} ${y}"/>${blocks}<path class="vg-bowl" d="M${x - 130} ${y} Q${x} ${y + 44} ${x + 130} ${y} Z"/></g>`;
      };
      const svg = `<path class="vg-stand" d="M${P[0]} ${P[1]} L${P[0]} ${P[1] + 170} M${P[0] - 90} ${P[1] + 170} L${P[0] + 90} ${P[1] + 170}"/>` +
        `<g class="vg-beam" style="transform-origin:${P[0]}px ${P[1]}px"><line class="vg-bar" x1="${P[0] - Lb}" y1="${P[1]}" x2="${P[0] + Lb}" y2="${P[1]}"/>${pan(0)}${pan(1)}</g>` +
        `<circle class="vg-pivot" cx="${P[0]}" cy="${P[1]}" r="11"/>`;
      const col = s => `<div class="vg-col ${s ? 'r' : 'l'}"><p class="vg-side">${fmt(s ? LB : LA)}</p>` +
        bySide[s].map(o => `<p class="vg-arg"${T(o.j)}><i aria-label="vikt ${o.w}">${'●'.repeat(o.w)}${'○'.repeat(3 - o.w)}</i>${fmt(o.t)}</p>`).join('') + `</div>`;
      let cues = '';
      if (steps) {
        seq.forEach(o => { const s = st('none'); cues += `<span data-dramaturgy-cue data-dramaturgy-focus="${k}" data-dramaturgy-target="${o.j}"${s} aria-hidden="true"></span>`; });
        cues += `<span data-dramaturgy-restore${st('none')} aria-hidden="true"></span>`;
      }
      body = `<style>${css}</style>` + (sl.caption ? `<p class="kicker"${A('fade')}>${fmt(sl.caption)}</p>` : '') + H2('', 'mask') +
        `<div class="vg-stage"${A(anim(ba, 'fade'), 150)}><svg class="vg-svg" viewBox="0 0 1920 1080" aria-hidden="true">${svg}</svg>${col(0)}${col(1)}` +
        (sl.conclusion ? `<p class="vg-end">${fmt(sl.conclusion)}</p>` : '') + `</div>` + cues;
      cls = uid + (plain(title).length > 44 ? ' fl-long' : '');
      attrs += ` data-dramaturgy="focus-restore" data-dramaturgy-state="${steps ? 'overview' : 'restored'}"${steps ? '' : ' data-dramaturgy-static="true"'}`;
      break;
    }
    case 'etapper': case 'vagval': case 'lager': case 'resonemang': case 'helhet': {
      cls = 'ed-layout';
      const max = L === 'lager' || L === 'resonemang' ? 3 : 4;
      const items=lines(sl.items).slice(0,max).map(v=>v.split('|').map(x=>x.trim()));
      const reveal=()=>steps ? st('rise') : A('rise',200+k++*150);
      const num=j=>`<small class="ed-num">${String(j+1).padStart(2,'0')}</small>`;
      const content=(p,j)=>num(j)+`<h3>${fmt(p[0]||'')}</h3><p>${fmt(p.slice(1).join(' | '))}</p>`;
      body=`<header class="ed-header">${sl.caption ? `<p class="ed-caption"${A('fade')}>${fmt(sl.caption)}</p>` : ''}${H2('','mask')}</header>`;
      if(L==='vagval') body+=`<div class="ed-comparison"><div class="ed-colheads"><span></span><h3>${fmt(sl.lt||'Alternativ A')}</h3><h3>${fmt(sl.rt||'Alternativ B')}</h3></div>`+items.map((p,j)=>`<article class="ed-row"${reveal()}><h3>${fmt(p[0])}</h3><p>${fmt(p[1]||'')}</p><p>${fmt(p.slice(2).join(' | '))}</p></article>`).join('')+'</div>';
      else if(L==='resonemang') body+=`<div class="ed-reason"><div class="ed-premises">`+items.map((p,j)=>`<article${reveal()}>${content(p,j)}</article>`).join('')+`</div><aside class="ed-landing"${steps ? st('mask') : A('mask',900)}><small class="ed-num">Slutsats</small><h3>${fmt(sl.text||'')}</h3></aside></div>`;
      else body+=`<div class="ed-${L}" style="--ed-count:${items.length}">`+items.map((p,j)=>`<article style="--ed-i:${j}"${reveal()}>${content(p,j)}</article>`).join('')+'</div>'+(steps && L==='etapper' && items.length>1 ? `<i class="fx-done"${st('none')} aria-hidden="true"></i>` : '');
      break;
    }

    case 'skiften': {
      const its = lines(sl.items).slice(0, 6).map(t => {
        const p = t.split('|');
        return { when: (p[0] || '').trim(), event: (p[1] || '').trim(), change: p.slice(2).join('|').trim() };
      });
      const n = Math.max(1, its.length), uid = 'u' + hash((sl.id || '') + i + L);
      let css = '';
      const points = its.map((o, j) => {
        const x = n === 1 ? 50 : 18 + j * 64 / (n - 1);
        const progress = n === 1 ? 100 : j * 100 / (n - 1);
        css += `.${uid}:has(.sk-point.k${j}.in) .sk-fill{width:${progress.toFixed(2)}%}.${uid}:has(.sk-point.k${j}.step-current) .sk-dot.k${j}{transform:translate(-50%,-50%) scale(1.45);background:var(--accent);box-shadow:0 0 0 10px var(--hl)}`;
        return `<article class="sk-point k${j}" data-pos="${j % 2 ? 'lower' : 'upper'}" style="left:${x}%"${steps ? st(stepA('fade')) : A(stepA('fade'), 350 + j * 140)}><i class="sk-dot k${j}" aria-hidden="true"></i><p class="sk-when">${fmt(o.when || String(j + 1))}</p><h3>${fmt(o.event || 'Brytpunkt')}</h3><p class="sk-change">${fmt(o.change || 'Beskriv vad som förändras efter brytpunkten.')}</p></article>`;
      }).join('');
      if (!steps) css += `.${uid} .sk-fill{width:100%}`;
      body = `<style>${css}</style><header class="fn-head">${sl.caption ? `<p class="kicker"${A(stepA('fade'))}>${fmt(sl.caption)}</p>` : ''}${H2('', 'mask')}</header>` +
        `<div class="sk-stage ${uid}"><div class="sk-axis" aria-hidden="true"><i class="sk-fill"></i></div><p class="sk-end sk-start">${fmt(sl.start || 'Start')}</p><p class="sk-end sk-finish">${fmt(sl.end || 'Slut')}</p>${points}</div>` +
        (sl.conclusion || sl.text ? `<p class="timeline-summary"${steps ? st(stepA('mask')) : A(stepA('mask'), 1300)}>${fmt(sl.conclusion || sl.text)}</p>` : '');
      cls = 'fn-layout ' + uid;
      break;
    }

    case 'prisma': {
      const its = lines(sl.items).slice(0, 5).map(t => { const p = t.split('|'); return { name: (p[0] || '').trim(), emphasis: (p[1] || '').trim(), basis: p.slice(2).join('|').trim() }; });
      const pos = its.length === 3 ? [[50,10],[83,74],[17,74]] : [[50,10],[87,28],[79,69],[21,69],[13,28]];
      const uid = 'u' + hash((sl.id || '') + i + L);
      let css = '';
      /* Strålen går från kärnans kant till etikettens kant, inte genom texten.
         Etiketternas höjd uppskattas från textlängden; scenen är cirka 1452 × 570 px. */
      const W = 1452, H = 570, gap = 18;
      const lineCount = (text, px, width) => Math.max(1, Math.ceil(plain(text).length * px * .55 / width));
      const qLines = lineCount(sl.question || 'Vad betraktar perspektiven?', 34, 378);
      const coreX = 235 + gap, coreY = Math.max(95, (68 + qLines * 41) / 2) + gap;
      const rays = its.map((o, j) => {
        const [x, y] = pos[j];
        css += `.${uid}:has(.pr-node.k${j}.step-current) .pr-ray.k${j}{opacity:1;stroke:var(--accent);stroke-width:4}.${uid}:has(.pr-node.k${j}.step-current) .pr-core{box-shadow:0 0 0 14px var(--hl)}`;
        const boxW = its.length === 5 && j === 0 ? 440 : 330;
        const nodeH = 30 + lineCount(o.emphasis, 29, boxW) * 34 + (o.basis ? 8 + lineCount(o.basis, 21, boxW) * 29 : 0);
        const dx = (x - 50) * W / 100, dy = (y - 50) * H / 100;
        const toEdge = Math.min(dx ? (boxW / 2 + gap) / Math.abs(dx) : Infinity, dy ? (nodeH / 2 + gap) / Math.abs(dy) : Infinity);
        const fromCore = 1 / Math.hypot(dx / coreX, dy / coreY), toNode = 1 - toEdge;
        if (!(toNode > fromCore)) return '';
        const P = f => `x${f[0]}="${(50 + dx * f[1] / W * 100).toFixed(2)}" y${f[0]}="${(50 + dy * f[1] / H * 100).toFixed(2)}"`;
        return `<line class="pr-ray k${j}" ${P([1, fromCore])} ${P([2, toNode])}/>`;
      }).join('');
      const nodes = its.map((o, j) => { const [x, y] = pos[j]; return `<article class="pr-node k${j}" style="left:${x}%;top:${y}%"${steps ? st(stepA('fade')) : A(stepA('fade'), 350 + j * 160)}><p class="pr-name">${fmt(o.name || `Perspektiv ${j + 1}`)}</p><h3>${fmt(o.emphasis)}</h3>${o.basis ? `<p>${fmt(o.basis)}</p>` : ''}</article>`; }).join('');
      body = `<style>${css}</style><header class="fn-head">${sl.caption ? `<p class="kicker"${A(stepA('fade'))}>${fmt(sl.caption)}</p>` : ''}${H2('', 'mask')}</header>` +
        `<div class="pr-stage pr-count-${its.length} ${uid}"><svg class="pr-rays" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${rays}</svg><div class="pr-core"><small>Gemensam fråga</small><p>${fmt(sl.question || 'Vad betraktar perspektiven?')}</p></div>${nodes}</div>` +
        `<div class="pr-outcomes">${sl.common ? `<p class="pr-common"${steps ? st(stepA('fade')) : A(stepA('fade'), 1250)}><b>Gemensamt</b>${fmt(sl.common)}</p>` : ''}${sl.tension ? `<p class="pr-tension"${steps ? st(stepA('fade')) : A(stepA('fade'), 1450)}><b>Spänning</b>${fmt(sl.tension)}</p>` : ''}</div>`;
      cls = 'fn-layout ' + uid;
      break;
    }

    case 'verkningar': {
      const its = lines(sl.items).slice(0, 3).map(t => { const p = t.split('|'); return { mechanism: (p[0] || '').trim(), change: p.slice(1).join('|').trim() }; });
      const n = Math.max(1, its.length), uid = 'u' + hash((sl.id || '') + i + L);
      let css = '';
      const mechanisms = its.map((o, j) => {
        const f = (j + 1) / (n + 1), progress = f * 100;
        css += `.${uid}:has(.vk-mech.k${j}.in) .vk-flow{width:${progress.toFixed(2)}%}.${uid}:has(.vk-mech.k${j}.step-current) .vk-node.k${j}{background:var(--accent);transform:translate(-50%,-50%) scale(1.35);box-shadow:0 0 0 9px var(--hl)}`;
        return `<article class="vk-mech k${j}" style="--f:${f.toFixed(4)};--n:${n}"${steps ? st(stepA('fade')) : A(stepA('fade'), 450 + j * 180)}><i class="vk-node k${j}" aria-hidden="true"></i><h3>${fmt(o.mechanism || `Mekanism ${j + 1}`)}</h3><p>${fmt(o.change)}</p></article>`;
      }).join('');
      css += `.${uid}:has(.vk-effect.in) .vk-flow{width:100%}`;
      if (!steps) css += `.${uid} .vk-flow{width:100%}`;
      body = `<style>${css}</style><header class="fn-head">${sl.caption ? `<p class="kicker"${A(stepA('fade'))}>${fmt(sl.caption)}</p>` : ''}${H2('', 'mask')}</header>` +
        `<div class="vk-stage ${uid}${Math.max(plain(sl.cause || '').length, plain(sl.effect || '').length) > 60 ? ' vk-long' : ''}"><div class="vk-line" aria-hidden="true"><i class="vk-flow"></i></div><article class="vk-cause"><small>Orsak</small><h3>${fmt(sl.cause || 'Utgångspunkt')}</h3></article>${mechanisms}<article class="vk-effect"${steps ? st(stepA('mask')) : A(stepA('mask'), 1200)}><small>Konsekvens</small><h3>${fmt(sl.effect || 'Resultat')}</h3></article></div>` +
        `<div class="vk-guards">${sl.condition ? `<p class="vk-condition"${steps ? st(stepA('fade')) : A(stepA('fade'), 1450)}><b>Villkor</b>${fmt(sl.condition)}</p>` : ''}${sl.alternative ? `<p class="vk-alternative"${steps ? st(stepA('fade')) : A(stepA('fade'), 1650)}><b>Alternativ förklaring</b>${fmt(sl.alternative)}</p>` : ''}</div>`;
      cls = 'fn-layout ' + uid;
      break;
    }

    case 'belagg': {
      const its = lines(sl.items).slice(0, 3).map(t => { const p = t.split('|'); return { excerpt: (p[0] || '').trim(), observation: (p[1] || '').trim(), interpretation: p.slice(2).join('|').trim() }; });
      const source = String(sl.text || '');
      const ranges = [];
      its.forEach((o, j) => {
        if (!o.excerpt) return;
        let at = source.indexOf(o.excerpt);
        while (at >= 0 && ranges.some(r => at < r.end && at + o.excerpt.length > r.start)) at = source.indexOf(o.excerpt, at + 1);
        if (at >= 0) ranges.push({ start: at, end: at + o.excerpt.length, j });
      });
      ranges.sort((a, b) => a.start - b.start);
      let cursor = 0, marked = '';
      ranges.forEach(r => { marked += fmt(source.slice(cursor, r.start)) + `<mark class="bl-mark k${r.j}">${fmt(source.slice(r.start, r.end))}</mark>`; cursor = r.end; });
      marked += fmt(source.slice(cursor));
      const uid = 'u' + hash((sl.id || '') + i + L);
      let css = '';
      its.forEach((o, j) => { css += `.${uid}:has(.bl-ob.k${j}.in) .bl-mark.k${j},.${uid}:has(.bl-int.k${j}.in) .bl-mark.k${j}{background-size:100% 42%;color:var(--ink)}.${uid}:has(.bl-int.k${j}.step-current) .bl-link.k${j}{opacity:1;transform:scaleX(1)}`; });
      const analyses = its.map((o, j) => `<section class="bl-analysis k${j}"><p class="bl-ob k${j}"${steps ? st(stepA('fade')) : A(stepA('fade'), 550 + j * 260)}><b>Iakttagelse</b>${fmt(o.observation)}</p><i class="bl-link k${j}" aria-hidden="true"></i><p class="bl-int k${j}"${steps ? st(stepA('fade')) : A(stepA('fade'), 720 + j * 260)}><b>Tolkning</b>${fmt(o.interpretation)}</p></section>`).join('');
      body = `<style>${css}</style><header class="fn-head">${sl.caption ? `<p class="kicker"${A(stepA('fade'))}>${fmt(sl.caption)}</p>` : ''}${sl.title ? H2('', 'mask') : ''}${sl.source ? `<p class="bl-source"${A(stepA('fade'), 200)}>${fmt(sl.source)}</p>` : ''}</header>` +
        `<div class="bl-stage ${uid}"><blockquote class="bl-text">${marked || 'Lägg till ett källutdrag.'}</blockquote><aside class="bl-notes">${analyses}</aside></div>` +
        `<div class="bl-outcomes">${sl.whole ? `<p class="bl-whole"${steps ? st(stepA('mask')) : A(stepA('mask'), 1450)}><b>Helhet</b>${fmt(sl.whole)}</p>` : ''}${sl.reservation ? `<p class="bl-reservation"${steps ? st(stepA('fade')) : A(stepA('fade'), 1650)}><b>Reservation</b>${fmt(sl.reservation)}</p>` : ''}</div>`;
      cls = 'fn-layout ' + uid;
      break;
    }

    case 'sammanflode': {
      const its = lines(sl.items).slice(0, 5).map(t => { const p = t.split('|'); return { contribution: (p[0] || '').trim(), adds: p.slice(1).join('|').trim() }; });
      const starts = [[5,14],[5,50],[5,86],[95,24],[95,70]], uid = 'u' + hash((sl.id || '') + i + L);
      let css = '';
      const streams = its.map((o, j) => { const [x, y] = starts[j]; const side = x < 50 ? 'left' : 'right'; css += `.${uid}:has(.sf-input.k${j}.step-current) .sf-stream.k${j}{opacity:1;stroke:var(--accent);stroke-width:5}`; return `<path class="sf-stream k${j}" d="M${x} ${y} C${side === 'left' ? 28 : 72} ${y},${side === 'left' ? 36 : 64} 48,50 52"/>`; }).join('');
      const inputs = its.map((o, j) => { const [x, y] = starts[j]; return `<article class="sf-input k${j} ${x < 50 ? 'left' : 'right'}" style="left:${x}%;top:${y}%"${steps ? st(stepA('fade')) : A(stepA('fade'), 350 + j * 170)}><h3>${fmt(o.contribution || `Bidrag ${j + 1}`)}</h3><p>${fmt(o.adds)}</p></article>`; }).join('');
      body = `<style>${css}</style><header class="fn-head">${sl.caption ? `<p class="kicker"${A(stepA('fade'))}>${fmt(sl.caption)}</p>` : ''}${H2('', 'mask')}</header>` +
        `<div class="sf-stage ${uid}"><svg class="sf-streams" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${streams}<path class="sf-out" d="M50 52 C50 70,60 80,72 96"/></svg>${inputs}<p class="sf-common"${steps ? st(stepA('fade')) : A(stepA('fade'), 1250)}><b>Gemensamt</b>${fmt(sl.common || 'Formulera den gemensamma grunden.')}</p></div>` +
        `<p class="sf-tension"${steps ? st(stepA('fade')) : A(stepA('fade'), 1450)}><b>Spänning</b>${fmt(sl.tension || 'Formulera det som fortfarande drar åt olika håll.')}</p>` +
        `<p class="sf-synthesis"${steps ? st(stepA('mask')) : A(stepA('mask'), 1700)}><b>Syntes</b>${fmt(sl.synthesis || 'Formulera den nya slutsats som bidragen tillsammans möjliggör.')}</p>`;
      cls = 'fn-layout ' + uid;
      break;
    }

    case 'egen': {
      const T = (deck && deck.templates || {})[sl.tpl];
      const tplId = String(sl.tpl || '').replace(/[^a-z0-9_-]/gi, '');
      if (!T) { body = `<h2>${fmt(title || 'Egen mall')}</h2><p class="lead">Mallen finns inte i den här presentationen.</p>`; break; }
      const its = lines(sl.items && lines(sl.items).length ? sl.items : sl.bullets);
      const item = t => { const p = t.split('|'); return p.length > 1 ? `<b>${fmt(p[0].trim())}</b><span>${fmt(p.slice(1).join('|').trim())}</span>` : `<span>${fmt(t)}</span>`; };
      const uses = name => new RegExp('\\{\\{\\s*' + name + '\\s*\\}\\}', 'i').test(T.html || '');
      /* Kameran drar ut från ett utsnitt: x y är vyns mittpunkt i procent, skala hur inzoomat den börjar. */
      const zoomAttr = zm => zm ? ` data-utzoom style="--zoom-x:${Math.max(0, Math.min(100, zm[0]))}%;--zoom-y:${Math.max(0, Math.min(100, zm[1]))}%;--zoom-from:${Math.max(1, Math.min(20, zm[2] || 4))}"` : '';
      const startView = sl.imageDirection && sl.imageDirection.start != null && String(sl.imageDirection.start).trim() !== '' ? numericTuple(sl.imageDirection.start, [50, 50, 1], 3) : null;
      const slot = {
        rubrik: fmt(title), text: fmt(sl.text || ''), etikett: fmt(sl.caption || ''), svar: fmt(sl.answer || ''),
        bild: esc(sl.image ? img(sl.image) : ''),
        bildid: sl.image ? `i-${hash(sl.image)}` : '', alt: esc(sl.alt || plain(title) || 'Bild'),
        bildstart: startView && startView[2] > 1 ? zoomAttr(startView) : '',
        punkter: uses('punkter') ? its.map(t => `<li${steps ? st(bodyA) : ''}>${item(t)}</li>`).join('') : '',
        bildsteg: uses('bildsteg') ? its.map(t => {
          const p = t.split('|').map(x => x.trim());
          /* Valfritt sista fält "utzoom: x y skala": steget börjar inzoomat med vyns mittpunkt i x y (procent av bilden,
             samma betydelse som startutsnitt) och drar sedan ut kameran till helbild. Mallens CSS sköter rörelsen. */
          const zm = p.length > 3 && /^utzoom\s*:/i.test(p[p.length - 1]) ? numericTuple(p.pop().replace(/^utzoom\s*:/i, ''), [50, 50, 4], 3) : null;
          const zoom = zoomAttr(zm);
          /* rörelse: skrivmaskin skriver fram stegets text tecken för tecken i snabb takt, som algoritmens tankar. Annars byts bara bilden. */
          /* Utan etikett och text är steget tyst: det byter bara bild. Mallens CSS kan dölja raden med [data-tyst]. */
          const tyst = !p[0] && !p.slice(2).join('').trim() ? ' data-tyst' : '';
          return `<figure class="image-step"${zoom}${tyst}${steps ? st(bodyA === 'type' ? 'typefast' : 'none') : ''}><img src="${esc(img(p[1] || ''))}" alt="${esc(plain(p[0] || ''))}"><figcaption><b>${fmt(p[0] || '')}</b><span>${fmt(p.slice(2).join(' | '))}</span></figcaption></figure>`;
        }).join('') : '',
        prövningar: uses('prövningar') ? its.map(t => {
          const p = t.split('|').map(x => x.trim());
          const condition = steps ? st('none') : '', answer = steps ? st('none') : '';
          const view = sl.image && /^vy:\s*[\d.]+\s+[\d.]+\s+[\d.]+\s+[\d.]+$/i.test(p[3] || '') ? numericTuple(p[3].slice(3), [0, 0, 100, 100], 4).map(n => Math.max(0, Math.min(100, n))) : null;
          const window = view ? `<div class="assumption-window" aria-hidden="true"><i style="left:${view[0]}%;top:${view[1]}%;width:${view[2]}%;height:${view[3]}%"></i></div>` : '';
          return `<li class="assumption"${condition}>${window}<b>${fmt(p[0] || '')}</b><span class="assumption-answer"${answer} aria-hidden="true"></span><div class="assumption-result"><strong>${fmt(p[1] || '')}</strong><p>${fmt(p.slice(2, view ? 3 : undefined).join(' | '))}</p></div></li>`;
        }).join('') : '',
        slutsteg: uses('slutsteg') ? `<span data-template-end${steps ? st('none') : ''} aria-hidden="true"></span>` : ''
      };
      const html = cleanHtml(T.html || '').replace(/\{\{\s*([a-zåäö]+)\s*\}\}/gi, (m, key) => slot[key.toLowerCase()] != null ? slot[key.toLowerCase()] : '');
      body = `<style>[data-tpl="${tplId}"]{${cleanCss(T.css || '')}}</style>` + html;
      cls = 'tpl'; attrs = ` data-tpl="${tplId}"`;
      break;
    }
    case 'quote':
      body = `<blockquote${A(anim(ta, 'blur'))}>${fmt(sl.text || title)}</blockquote>` +
        (sl.caption ? `<p class="by"${A('fade', 900)}>${fmt(sl.caption)}</p>` : '');
      break;
  }
  if (sl.image && ['title', 'section', 'statement', 'quote', 'number'].includes(L)) {
    const src = img(sl.image);
    if (src) { cls += ' withimg'; body += `<figure class="bleed"${A('fade', 0, ' data-duration="1400"')}><img src="${esc(src)}" alt="${esc(sl.alt || '')}" data-id="i-${hash(sl.image)}"></figure>`; }
  } else if (sl.image && (['bullets', 'compare', 'table', 'triad'].includes(L) || ((L === 'cards' || L === 'motsats') && sl.banner))) {
    const src = img(sl.image);
    if (src) { cls += ' hasbanner'; body = `<figure class="banner"${A('fade', 0, ' data-duration="1200"')}><img src="${esc(src)}" alt="${esc(sl.alt || '')}" data-id="i-${hash(sl.image)}"></figure>` + body; }
  }
  if (Array.isArray(sl.layers) && sl.layers.length) {
    const col = c => ({ text: 'var(--ink)', dampad: 'var(--muted)', accent: 'var(--accent)', accent2: 'var(--accent-2)', bakgrund: 'var(--bg)', yta: 'var(--surface)', vit: '#fff', svart: '#000' }[c] || 'var(--ink)');
    const fill = f => ({ yta: 'var(--surface)', accent: 'var(--accent)', markering: 'var(--hl)', bakgrund: 'var(--bg)' }[f] || '');
    body += '<div class="lyrs">' + sl.layers.map(l => {
      const x = Math.round(+l.x || 0), y = Math.round(+l.y || 0), w = Math.max(10, Math.round(+l.w || 400)), h = Math.max(10, Math.round(+l.h || 100));
      const an = l.anim && BODY_ANIMS[l.anim] && l.anim !== 'auto' ? l.anim : 'fade';
      const at = l.step ? st(an === 'none' ? 'fade' : an) : (an === 'none' ? '' : A(an, 250));
      let inner = '';
      const t = l.type || 'text';
      if (t === 'text') {
        const f = fill(l.fill);
        const st2 = `font-size:${+l.size || 40}px;color:${col(l.color)};text-align:${{ center: 'center', höger: 'right', right: 'right' }[l.align] || 'left'};` +
          (l.bold ? 'font-weight:700;' : '') + (l.font === 'rubrik' ? 'font-family:var(--font-display,var(--font));font-style:var(--h-style,normal);letter-spacing:var(--h-track,-.02em);font-weight:' + (l.bold ? 800 : 'var(--h-weight,650)') + ';line-height:1.05;' : '') +
          (f ? `background:${f};padding:.35em .55em;border-radius:var(--radius,14px);` : '');
        inner = `<div class="lyr-t" style="${st2}">${fmt(l.text || '')}</div>`;
      } else if (t === 'bild') {
        const src = l.src ? img(l.src) : '';
        inner = src ? `<img src="${esc(src)}" alt="${esc(l.alt || '')}" style="object-fit:${l.fit === 'hela' ? 'contain' : 'cover'}">` : '<div class="ph">Ingen bild</div>';
      } else if (t === 'pil') {
        const sw = +l.stroke || 8;
        inner = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><line x1="${sw}" y1="${h / 2}" x2="${Math.max(sw, w - sw * 3.2)}" y2="${h / 2}" stroke="${col(l.color || 'accent')}" stroke-width="${sw}" stroke-linecap="round"/><path d="M${w - sw * 4.2} ${h / 2 - sw * 2.4} L${w - sw * 0.6} ${h / 2} L${w - sw * 4.2} ${h / 2 + sw * 2.4}" fill="none" stroke="${col(l.color || 'accent')}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      } else if (t === 'markering') {
        inner = `<div class="sh" style="background:${fill(l.fill) || 'var(--hl)'}"></div>`;
      } else {
        const f = fill(l.fill);
        inner = `<div class="sh${t === 'cirkel' ? ' round' : ''}" style="border-color:${col(l.color || 'accent')};border-width:${+l.stroke || 6}px;${f ? 'background:' + f + ';' : ''}"></div>`;
      }
      return `<div class="lyr lyr-${esc(t)}" data-lid="${esc(l.id || '')}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"${at}><div class="lyr-in"${+l.rot ? ` style="transform:rotate(${+l.rot}deg)"` : ''}>${inner}</div></div>`;
    }).join('') + '</div>';
  }
  const tr = sl.transition || 'auto';
  const bg = sl.bg || (deck && deck.bg) || 'none';
  const palette=ACCENTS[sl.accent];
  const paint=palette ? ` style="--slide-accent-light:${palette[0]};--slide-accent-dark:${palette[1]}" data-slide-accent="true"` : '';
  if (cls.includes('fn-layout') && plain(title).length > 64) cls += ' fn-long';
  /* Miljö bakom bilden, en lapp uppe till höger och en källrad nere till vänster fungerar i alla mallar.
     I spelaren ligger miljön i ett eget lager som står kvar mellan bilder med samma miljö. */
  const envSrc = sl.env ? img('img:' + envPath(sl.env)) : '', envD = envDim(sl.env);
  const envAttr = envSrc ? ` data-env="${esc(envSrc)}" data-env-dim="${envD}"` : '';
  const envLayer = envSrc ? (isVideo(envSrc) ? `<div class="sl-env" style="--env-dim:${envD}" aria-hidden="true"></div>` : `<div class="sl-env" style="--env-dim:${envD};background-image:url('${esc(envSrc)}')" aria-hidden="true"></div>`) : '';
  const badge = sl.badge && !/data-own-badge/.test(attrs) ? `<p class="sl-badge">${fmt(sl.badge)}</p>` : '';
  const credit = sl.credit ? `<p class="sl-credit">${fmt(sl.credit)}</p>` : '';
  return `<section class="slide ${cls}" data-layout="${L}" data-transition="${tr}" data-bg="${bg}" data-i="${i}"${dim ? ` data-focus="${focus}"` : ''}${ba === 'none' ? ' data-body-motion="none"' : ''}${paint}${envAttr}${attrs}>${envLayer}${body}${badge}${credit}</section>`;
}

/* ---------- egna mallar: rensa HTML och CSS ---------- */
function cleanHtml(html) {
  if (typeof DOMParser === 'undefined') return '';
  const doc = new DOMParser().parseFromString('<div id="r">' + String(html) + '</div>', 'text/html');
  const root = doc.getElementById('r');
  if (!root) return '';
  root.querySelectorAll('script,style,iframe,object,embed,link,meta,base,form,input,button,textarea,select,frame,frameset,audio,video,source').forEach(n => n.remove());
  root.querySelectorAll('*').forEach(el => {
    [...el.attributes].forEach(a => {
      const n = a.name.toLowerCase(), v = a.value.trim().toLowerCase();
      if (n.startsWith('on') || n === 'srcset' || n === 'formaction') el.removeAttribute(a.name);
      else if ((n === 'href' || n === 'src' || n === 'xlink:href') && !(v.startsWith('{{') || v.startsWith('data:image/') || v.startsWith('#') || v === '')) el.removeAttribute(a.name);
    });
  });
  return root.innerHTML;
}
function cleanCss(css) {
  return String(css).replace(/<\/?style[^>]*>/gi, '').replace(/@import[^;]*;?/gi, '').replace(/url\(\s*(['"]?)(?!data:)[^)]*\)/gi, 'none').replace(/expression\s*\(/gi, '(').replace(/<\//g, '');
}

/* ---------- animationer ---------- */
const ANIMS = {
  fade: { k: [{ opacity: 0 }, { opacity: 1 }], d: 700 },
  rise: { k: [{ opacity: 0, transform: 'translateY(44px)' }, { opacity: 1, transform: 'none' }], d: 850 },
  drop: { k: [{ opacity: 0, transform: 'translateY(-44px)' }, { opacity: 1, transform: 'none' }], d: 850 },
  left: { k: [{ opacity: 0, transform: 'translateX(-70px)' }, { opacity: 1, transform: 'none' }], d: 850 },
  right: { k: [{ opacity: 0, transform: 'translateX(70px)' }, { opacity: 1, transform: 'none' }], d: 850 },
  zoom: { k: [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], d: 900 },
  pop: { k: [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.05)', offset: .7 }, { opacity: 1, transform: 'none' }], d: 650 },
  blur: { k: [{ opacity: 0, filter: 'blur(26px)' }, { opacity: 1, filter: 'blur(0px)' }], d: 1100 },
  wipe: { k: [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], d: 950 },
  mask: { k: [{ clipPath: 'inset(0 0 100% 0)', transform: 'translateY(.5em)', opacity: 0 }, { clipPath: 'inset(0 0 0% 0)', transform: 'none', opacity: 1, offset: .999 }, { clipPath: 'none', transform: 'none', opacity: 1 }], d: 1100 },
  reveal: { k: [{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)' }], d: 1400 },
  grow: { k: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], d: 1000 },
  corner: { k: [{ opacity: 0, transform: 'translate(90px,-90px) scale(1.04)' }, { opacity: 1, transform: 'none' }], d: 1200 },
  hold: { k: [{ opacity: 1 }, { opacity: 1 }], d: 20 },
  curtainL: { k: [{ transform: 'translateX(0)', opacity: 1 }, { opacity: 1, offset: .8 }, { transform: 'translateX(-101%)', opacity: 0 }], d: 1500 },
  curtainR: { k: [{ transform: 'translateX(0)', opacity: 1 }, { opacity: 1, offset: .8 }, { transform: 'translateX(101%)', opacity: 0 }], d: 1500 },
  beam: { k: [{ opacity: 0, transform: 'scale(.82)' }, { opacity: 1, transform: 'none' }], d: 2200 },
  cornerb: { k: [{ opacity: 0, transform: 'translate(-90px,90px) scale(1.04)' }, { opacity: 1, transform: 'none' }], d: 1200 }
};
function splitWords(el) {
  if (el._split) return el._split;
  const out = [];
  const walk = (n) => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const parts = c.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const s = document.createElement('span'); s.className = 'w'; s.textContent = p; frag.appendChild(s); out.push(s);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') {
        if (c.tagName === 'MARK' || c.tagName === 'SUP' || c.tagName === 'SUB') { c.classList.add('w'); out.push(c); }
        else walk(c);
      }
    });
  };
  walk(el);
  el._split = out;
  return out;
}
function countUp(el, delay, dur) {
  if (el._orig == null) el._orig = el.innerHTML;
  const txt = el.textContent;
  const m = txt.match(/-?\d[\d\s ]*(?:[.,]\d+)?/);
  if (!m) return playNamed(el, 'rise', delay, dur);
  const raw = m[0].replace(/[\s\u00a0]+$/, '');
  const sep = raw.includes(',') ? ',' : '.';
  const dec = (raw.split(/[.,]/)[1] || '').length;
  const target = parseFloat(raw.replace(/[\s ]/g, '').replace(',', '.'));
  const group = /\d[\s ]\d/.test(raw);
  const pre = txt.slice(0, m.index), post = txt.slice(m.index + raw.length);
  const f = (v) => {
    let s = v.toFixed(dec);
    let [a, b] = s.split('.');
    if (group) a = a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return pre + a + (b ? sep + b : '') + post;
  };
  const D = dur || 1600, t0 = performance.now() + (delay || 0);
  el.textContent = f(0);
  const a = el.animate(ANIMS.fade.k, { duration: 300, delay: delay || 0, fill: 'backwards' });
  let raf;
  const tick = (now) => {
    const p = Math.min(1, Math.max(0, (now - t0) / D));
    const e = 1 - Math.pow(1 - p, 4);
    el.textContent = f(target * e);
    if (p < 1) raf = requestAnimationFrame(tick); else el.innerHTML = el._orig;
  };
  raf = requestAnimationFrame(tick);
  return { cancel() { cancelAnimationFrame(raf); a.cancel(); el.innerHTML = el._orig; }, finish() { cancelAnimationFrame(raf); a.finish(); el.innerHTML = el._orig; } };
}
/* Kodskrivning: raderna visas tecken för tecken genom att bredden (i ch) växer, så syntaxfärgerna
   behålls. Indrag hoppar fram direkt, som i en editor. finish() visar allt direkt. */
function typeCode(el, delay, only) {
  const rows = only ? [only] : [...el.querySelectorAll('.ks-line')];
  const set = (row, n) => { row.style.setProperty('--n', n); };
  rows.forEach(r => { set(r, +r.dataset.indent || 0); r.classList.remove('cur', 'typed'); });
  if (!only) el.classList.add('typing');
  /* Takten anpassas efter kodens längd: hela koden skrivs på omkring fyra sekunder, oavsett antal rader. */
  const chars = rows.reduce((a, r) => a + Math.max(0, (+r.dataset.len || 0) - (+r.dataset.indent || 0)), 0);
  const per = Math.max(6, Math.min(30, 2600 / Math.max(1, chars))), gap = only ? 0 : Math.max(40, Math.min(120, 900 / Math.max(1, rows.length)));
  let li = 0, n = rows.length ? +rows[0].dataset.indent || 0 : 0, to;
  const cur = r => { if (only) return; el.querySelectorAll('.ks-line.cur').forEach(x => x.classList.remove('cur')); if (r) r.classList.add('cur'); };
  const tick = () => {
    const row = rows[li]; if (!row) { end(); return; }
    cur(row); row.classList.add('typed');
    const len = +row.dataset.len || 0;
    if (n < len) {
      /* Vid snabb takt skrivs två tecken åt gången, eftersom webbläsarens timer inte hinner med kortare pauser. */
      const k = per < 12 ? 2 : 1;
      n = Math.min(len, n + k); set(row, n);
      const ch = (row.dataset.raw || '').charAt(n - 1);
      to = setTimeout(tick, k * per * (ch === ' ' ? .6 : .5 + Math.random()) + (/[(:,\]]/.test(ch) ? per * 1.5 : 0));
    } else {
      li++; if (li < rows.length) { n = +rows[li].dataset.indent || 0; set(rows[li], n); to = setTimeout(tick, gap); } else end();
    }
  };
  const end = () => {
    clearTimeout(to);
    rows.forEach(r => { set(r, +r.dataset.len || 0); r.classList.add('typed'); });
    el.classList.remove('typing');
    if (!only) cur(rows[rows.length - 1]); else cur(only);
  };
  to = setTimeout(tick, (delay || 0) + (only ? 60 : 500));
  return { cancel: end, finish: end };
}
/* Skriver fram text tecken för tecken med ett blinkande block, som i en kommandotolk. Formatering och
   radbrytningar står still: det som ännu inte är skrivet finns redan på plats men är osynligt. */
let TYPE_FREE = 0;
function typeOut(el, delay, fast) {
  if (el._type) el._type.finish();
  const parts = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) if (n.nodeValue.trim() && !(n.parentElement && n.parentElement.closest('svg,style,script'))) parts.push(n);
  const total = parts.reduce((a, n) => a + n.nodeValue.length, 0);
  if (!total) return { cancel() {}, finish() {} };
  const segs = parts.map(n => { const full = n.nodeValue, rest = document.createElement('span'); rest.className = 'type-rest'; rest.textContent = full; n.nodeValue = ''; n.parentNode.insertBefore(rest, n.nextSibling); return { n, rest, full }; });
  const cur = document.createElement('i'); cur.className = 'type-cur'; cur.setAttribute('aria-hidden', 'true');
  el.classList.add('typing');
  /* Takten räknas ut i förväg, så att flera texter på samma bild kan skrivas en i taget. */
  /* fast: algoritmens korta rader ska vara framme på under en sekund. */
  const per = fast ? Math.max(5, Math.min(18, 420 / total)) : Math.max(14, Math.min(50, 2400 / total)), waits = [];
  segs.forEach(s => { for (const ch of s.full) waits.push(per * (.6 + Math.random() * .8) + (/[.,:;!?]/.test(ch) ? per * (fast ? 1.5 : 4) : 0)); });
  const now = performance.now(), start = Math.max(now + (delay || 0) + (fast ? 60 : 250), TYPE_FREE);
  TYPE_FREE = start + waits.reduce((a, w) => a + w, 0) + 150;
  let si = 0, ci = 0, k = 0, to, off;
  const at = () => { const s = segs[si]; s.rest.parentNode.insertBefore(cur, s.rest); };
  const clean = () => { clearTimeout(to); clearTimeout(off); segs.forEach(s => { s.n.nodeValue = s.full; s.rest.remove(); }); cur.remove(); el.classList.remove('typing'); el._type = null; };
  const stop = () => { clean(); TYPE_FREE = 0; };
  const idle = () => {
    el.classList.remove('typing');
    if (TYPE_FREE > performance.now() + 250) { cur.remove(); off = setTimeout(clean, 50); return; }
    off = setTimeout(() => { cur.classList.add('bye'); off = setTimeout(clean, 450); }, 1500);
  };
  const tick = () => {
    let s = segs[si];
    while (ci >= s.full.length && si < segs.length - 1) { si++; ci = 0; s = segs[si]; at(); }
    if (ci >= s.full.length) { idle(); return; }
    /* Vid snabb takt skrivs två tecken per steg, eftersom webbläsarens timer inte hinner med kortare pauser. */
    const step = per < 12 ? 2 : 1, w =(waits[k] || per) + (step > 1 ? (waits[k + 1] || per) : 0);
    ci = Math.min(s.full.length, ci + step); k += step; s.n.nodeValue = s.full.slice(0, ci); s.rest.textContent = s.full.slice(ci);
    to = setTimeout(tick, w);
  };
  to = setTimeout(() => { at(); tick(); }, start - now);
  el._type = { cancel: stop, finish: stop };
  return el._type;
}
function playNamed(el, name, delay, dur) {
  if (name === 'none') return { cancel() {}, finish() {} };
  if (name === 'slats' || name === 'trace' || name === 'focusline') {
    const animations=[];
    if(name === 'slats') el.querySelectorAll('i').forEach((p,j)=>animations.push(p.animate([{transform:'translateY(0)'},{transform:`translateY(${j%2 ? '-' : ''}102%)`}],{duration:1400,delay:(delay||0)+j*65,easing:EASE,fill:'backwards'})));
    else {
      animations.push(el.animate([{opacity:0,transform:'translateY(18px)',filter:'blur(5px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:850,delay:delay||0,easing:EASE,fill:'backwards'}));
      el.querySelectorAll('path').forEach(p=>animations.push(p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1200,delay:(delay||0)+160,easing:EASE,fill:'backwards'})));
    }
    return {cancel(){animations.forEach(a=>a.cancel());},finish(){animations.forEach(a=>a.finish());}};
  }
  if (name === 'words') {
    const ws = splitWords(el);
    const list = ws.map((w, j) => w.animate([{ opacity: 0, transform: 'translateY(.35em)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: dur || 750, delay: (delay || 0) + j * 70, easing: EASE, fill: 'backwards' }));
    return { cancel() { list.forEach(a => a.cancel()); }, finish() { list.forEach(a => a.finish()); } };
  }
  if (name === 'count') return countUp(el, delay, dur);
  if (name === 'draw') return el.animate([{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: dur || 1600, delay: delay || 0, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' });
  if (name === 'gauge') { const to = getComputedStyle(el).strokeDashoffset || '0'; return el.animate([{ strokeDashoffset: 100 }, { strokeDashoffset: parseFloat(to) }], { duration: dur || 1800, delay: delay || 0, easing: 'cubic-bezier(.3,.9,.3,1)', fill: 'backwards' }); }
  if (name === 'travel') { const to = el.style.offsetDistance || getComputedStyle(el).offsetDistance || '100%'; return el.animate([{ offsetDistance: el.dataset.from || '0%', opacity: 0 }, { opacity: 1, offset: .12 }, { offsetDistance: to, opacity: 1 }], { duration: dur || 2000, delay: delay || 0, easing: 'cubic-bezier(.3,.9,.3,1)', fill: 'backwards' }); }
  if (name === 'orbit') {
    const pts = String(el.dataset.path || '').split(' ').filter(Boolean).map(p => p.split(',').map(Number));
    if (!pts.length) return playNamed(el, 'fade', delay, dur);
    const fr = pts.map(([x, y], q) => ({ transform: `translate(${x}px,${y}px)`, opacity: q === 0 ? 0 : 1 }));
    return el.animate(fr, { duration: dur || 1300, delay: delay || 0, easing: 'cubic-bezier(.25,.8,.3,1)', fill: 'backwards' });
  }
  if (name === 'glide') {
    const from = parseFloat(el.dataset.from || 40), to = parseFloat(el.getAttribute('startOffset')) || 0, D = dur || 2400, t0 = performance.now() + (delay || 0);
    let raf; el.setAttribute('startOffset', from + '%');
    const tick = now => { const p = Math.min(1, Math.max(0, (now - t0) / D)), e = 1 - Math.pow(1 - p, 3); el.setAttribute('startOffset', (from + (to - from) * e) + '%'); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const end = () => { cancelAnimationFrame(raf); el.setAttribute('startOffset', to + '%'); };
    return { cancel: end, finish: end };
  }
  if (name === 'type') return typeOut(el, delay);
  if (name === 'typefast') return typeOut(el, delay, true);
  if (name === 'typecode') return typeCode(el, delay);
  if (name === 'typeline') return typeCode(el.closest('.ks-code') || el, delay, el);
  const p = ANIMS[name] || ANIMS.fade;
  return el.animate(p.k, { duration: dur || p.d, delay: delay || 0, easing: EASE, fill: 'backwards' });
}
function playEl(el, base) {
  const name = el.dataset.anim;
  const delay = (+el.dataset.delay || 0) + (base || 0);
  const dur = +el.dataset.duration || 0;
  if (el.dataset.stagger) {
    const gap = +el.dataset.stagger;
    return [...el.children].map((c, j) => playNamed(c, name, delay + j * gap, dur));
  }
  return [playNamed(el, name, delay, dur)];
}

/* ---------- bakgrunder ---------- */
function rgbaOf(c, a) {
  c = String(c || '').trim();
  let m = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) { let h = m[1]; if (h.length === 3) h = h.split('').map(x => x + x).join(''); const n = parseInt(h, 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }
  m = c.match(/rgba?\(([^)]+)\)/); if (m) { const p = m[1].split(/[ ,\/]+/).filter(Boolean); return `rgba(${p[0]},${p[1]},${p[2]},${a})`; }
  return `rgba(255,255,255,${a * .5})`;
}
function mixOf(a, b, t) {
  const n = c => (rgbaOf(c, 1).match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number);
  const A = n(a), B = n(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
}
let grainCanvas = null;
function grainTile() {
  if (grainCanvas) return grainCanvas;
  const s = 128, cv = document.createElement('canvas'); cv.width = cv.height = s;
  const x = cv.getContext('2d'), img = x.createImageData(s, s);
  for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255 | 0; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  x.putImageData(img, 0, 0);
  return (grainCanvas = cv);
}
const BG = {
  /* Fokusljus: ett mjukt ljus som följer scenens fokus. Stilla när fokus står still.
     st.goal sätts av player via Backdrop.focus(). Returnerar true medan ljuset rör sig. */
  fokusljus(ctx, w, h, t, c, d, st) {
    const goal = st.goal || { x: .5, y: .42, f: 0 };
    if (!st.p || st.snap) st.p = { x: goal.x, y: goal.y, f: goal.f };
    st.snap = false;
    const dt = Math.min(64, Math.max(0, t - (st.last || t))); st.last = t;
    const k = 1 - Math.exp(-dt / 380), p = st.p;
    p.x += (goal.x - p.x) * k; p.y += (goal.y - p.y) * k; p.f += (goal.f - p.f) * k;
    const M = Math.max(w, h), light = c.lum > .5, A = c.alpha * (light ? .6 : 1);
    const X = p.x * w, Y = p.y * h, f = p.f;
    // ljuset är accenten blandad mot textfärgen: ett kyligt scenljus snarare än en färgad fläck
    const key = mixOf(c.accent, c.ink, light ? .2 : .42);
    // huvudljuset: brett och tillplattat vid helheten, samlat och något starkare vid fokus
    const R = M * (.78 - .34 * f), a = (light ? .1 + .1 * f : .085 + .085 * f) * A, flat = .62;
    ctx.save(); ctx.translate(X, Y); ctx.scale(1, flat);
    let g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
    g.addColorStop(0, rgbaOf(key, a)); g.addColorStop(.42, rgbaOf(key, a * .4)); g.addColorStop(1, rgbaOf(key, 0));
    ctx.fillStyle = g; ctx.fillRect(-X, -Y / flat, w, h / flat);
    ctx.restore();
    // vinjett hela tiden, lite djupare vid fokus så att omgivningen sjunker undan men syns
    g = ctx.createRadialGradient(w / 2, h * .46, M * .3, w / 2, h * .46, M * .8);
    g.addColorStop(0, light ? rgbaOf(c.ink, 0) : 'rgba(0,0,0,0)');
    g.addColorStop(1, light ? rgbaOf(c.ink, (.04 + .03 * f) * c.alpha) : `rgba(0,0,0,${(.3 + .12 * f) * c.alpha})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // fint korn mot trappsteg i mörka gradienter på projektorer; slumpas en gång och står still
    ctx.globalAlpha = (light ? .025 : .045) * c.alpha;
    ctx.fillStyle = ctx.createPattern(grainTile(), 'repeat');
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;
    return Math.abs(goal.x - p.x) + Math.abs(goal.y - p.y) + Math.abs(goal.f - p.f) > .0008;
  },
  ljus(ctx, w, h, t, c, d) {
    const M = Math.max(w, h);
    [[.16, .2, .62, c.accent, .22, 0], [.88, .86, .66, c.accent2, .17, 2.1], [.62, .06, .38, c.accent, .1, 4.2], [.3, .95, .45, c.accent2, .08, 5.3]].forEach(([x, y, r, col, a, ph]) => {
      const X = (x + Math.sin(t * .00006 + ph) * .07) * w, Y = (y + Math.cos(t * .00005 + ph * 1.3) * .08) * h, R = r * M * (1 + Math.sin(t * .00009 + ph) * .06);
      const g = ctx.createRadialGradient(X, Y, 0, X, Y, R);
      g.addColorStop(0, rgbaOf(col, a * c.alpha)); g.addColorStop(.45, rgbaOf(col, a * c.alpha * .42)); g.addColorStop(1, rgbaOf(col, 0));
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    });
  },
  field(ctx, w, h, t, c, d) {
    const gap = 64 * d, len = 20 * d;
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2 * d; ctx.lineCap = 'round';
    for (let x = gap / 2; x < w; x += gap) for (let y = gap / 2; y < h; y += gap) {
      const a = Math.sin(x * .0019 / d + t * .00012) * 1.5 + Math.cos(y * .0024 / d - t * .0001) * 1.3;
      const m = (Math.sin(x * .004 / d - y * .003 / d + t * .0004) + 1) / 2;
      ctx.globalAlpha = c.alpha * (.08 + m * .28);
      const dx = Math.cos(a) * len * (.5 + m * .5), dy = Math.sin(a) * len * (.5 + m * .5);
      ctx.beginPath(); ctx.moveTo(x - dx, y - dy); ctx.lineTo(x + dx, y + dy); ctx.stroke();
    }
  },
  nodes(ctx, w, h, t, c, d, st) {
    if (!st.p) { st.p = []; for (let i = 0; i < 46; i++) st.p.push({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .00004, vy: (Math.random() - .5) * .00004 }); st.last = t; }
    const dt = Math.min(64, t - (st.last || t)); st.last = t;
    const P = st.p, R = Math.max(w, h) * .17;
    P.forEach(p => { p.x = (p.x + p.vx * dt + 1) % 1; p.y = (p.y + p.vy * dt + 1) % 1; });
    ctx.strokeStyle = c.accent; ctx.fillStyle = c.accent; ctx.lineWidth = 1.5 * d;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const dx = (P[i].x - P[j].x) * w, dy = (P[i].y - P[j].y) * h, dist = Math.hypot(dx, dy);
      if (dist < R) { ctx.globalAlpha = c.alpha * .32 * (1 - dist / R); ctx.beginPath(); ctx.moveTo(P[i].x * w, P[i].y * h); ctx.lineTo(P[j].x * w, P[j].y * h); ctx.stroke(); }
    }
    ctx.globalAlpha = c.alpha * .5;
    P.forEach(p => { ctx.beginPath(); ctx.arc(p.x * w, p.y * h, 3.5 * d, 0, 7); ctx.fill(); });
  },
  orbits(ctx, w, h, t, c, d) {
    const cx = w * .82, cy = h * .62;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.32);
    ctx.lineWidth = 1.4 * d; ctx.strokeStyle = c.accent; ctx.fillStyle = c.accent;
    for (let k = 0; k < 5; k++) {
      const rx = (220 + k * 170) * d, ry = rx * .42;
      ctx.globalAlpha = c.alpha * (.16 - k * .018);
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
      const sp = .00011 / (1 + k * .6), a = t * sp * (k % 2 ? -1 : 1) + k * 1.7;
      for (let q = 0; q < 14; q++) { const aa = a - q * .018; ctx.globalAlpha = c.alpha * .5 * (1 - q / 14); ctx.beginPath(); ctx.arc(Math.cos(aa) * rx, Math.sin(aa) * ry, (4.2 - q * .22) * d, 0, 7); ctx.fill(); }
    }
    ctx.restore();
  },
  waves(ctx, w, h, t, c, d) {
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2 * d;
    for (let i = 0; i < 10; i++) {
      const y0 = h * (.52 + i * .05);
      ctx.globalAlpha = c.alpha * (.1 + i * .03);
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8 * d) {
        const y = y0 + Math.sin(x * .004 / d + t * .0006 + i * .5) * 26 * d + Math.sin(x * .0017 / d - t * .0004 + i) * 34 * d;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  }
};
function Backdrop(canvas, root, live) {
  const ctx = canvas.getContext('2d');
  let cur = 'none', prev = 'none', f0 = 0, raf = 0, W = 0, H = 0, d = 1, colors = null, frame = 0;
  const state = {};
  const lumOf = v => { const m = rgbaOf(v, 1).match(/rgba\(([\d.]+),([\d.]+),([\d.]+)/); return m ? (.2126 * m[1] + .7152 * m[2] + .0722 * m[3]) / 255 : 0; };
  const readColors = () => { const cs = getComputedStyle(root); const bgc = cs.getPropertyValue('--bg').trim(); colors = { accent: cs.getPropertyValue('--accent').trim() || '#2F5BF5', accent2: cs.getPropertyValue('--accent-2').trim() || '#FFB547', ink: cs.getPropertyValue('--ink').trim() || '#111', lum: bgc ? lumOf(bgc) : 0, alpha: 1 }; };
  function size() {
    const r = canvas.getBoundingClientRect(); d = Math.min(2, G.devicePixelRatio || 1);
    W = Math.max(1, Math.round(r.width * d)); H = Math.max(1, Math.round(r.height * d));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  }
  function draw(t) {
    if (!colors || frame++ % 90 === 0) readColors();
    ctx.clearRect(0, 0, W, H);
    const f = Math.min(1, (t - f0) / 900);
    if (prev !== 'none' && f < 1 && BG[prev]) { ctx.save(); colors.alpha = 1 - f; BG[prev](ctx, W, H, t, colors, d, state[prev] = state[prev] || {}); ctx.restore(); }
    let moving = false;
    if (cur !== 'none' && BG[cur]) { ctx.save(); colors.alpha = prev === cur ? 1 : f; moving = BG[cur](ctx, W, H, t, colors, d, state[cur] = state[cur] || {}) !== false; ctx.restore(); }
    ctx.globalAlpha = 1;
    return f < 1 || moving;
  }
  function loop(t) { const more = draw(t); raf = (live() && !reduced() && more) ? requestAnimationFrame(loop) : 0; }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  return {
    set(kind) {
      kind = BG[kind] ? kind : 'none';
      if (kind === cur) { kick(); return; }
      prev = cur; cur = kind; f0 = performance.now();
      if (reduced() || !live()) { f0 = -1e9; prev = 'none'; }
      size(); kick();
    },
    focus(goal) {
      const st = state.fokusljus = state.fokusljus || {};
      st.goal = goal || { x: .5, y: .42, f: 0 };
      if (reduced() || !live()) st.snap = true;
      if (cur === 'fokusljus') kick();
    },
    resize() { size(); colors = null; kick(); },
    refresh() { colors = null; kick(); },
    stop() { cancelAnimationFrame(raf); raf = 0; }
  };
}

/* ---------- miniatyrer ---------- */
let thumbRO = null;
function fitThumb(el) {
  if (!thumbRO && G.ResizeObserver) thumbRO = new ResizeObserver(es => es.forEach(e => { const w = e.contentRect.width; if (w) e.target.style.setProperty('--s', w / 1920); }));
  if (thumbRO) thumbRO.observe(el);
}
const TVARS = ['bg', 'surface', 'ink', 'muted', 'line', 'accent', 'accent-2', 'hl', 'font', 'font-display', 'font-mono', 'h-weight', 'h-track', 'h-case', 'h-style', 'radius', 'acc-l', 'acc-d'];
function applyTheme(el, theme) {
  const t = theme || {};
  const T = THEMES[t.id] || THEMES.scen;
  TVARS.forEach(k => el.style.removeProperty('--' + k));
  const acc = t.accent && t.accent !== 'auto' ? ACCENTS[t.accent] : null;
  if (T.v) {
    Object.entries(T.v).forEach(([k, v]) => el.style.setProperty('--' + k, v));
    if (acc) el.style.setProperty('--accent', T.look === 'dark' ? acc[1] : acc[0]);
    el.dataset.look = T.look;
    el.style.setProperty('--font', T.fb); el.style.setProperty('--font-display', T.fd);
    el.style.setProperty('--h-weight', String(T.hw)); el.style.setProperty('--h-track', T.ht);
    el.style.setProperty('--h-case', T.hc || 'none'); el.style.setProperty('--radius', T.r);
    if (T.fm) el.style.setProperty('--font-mono', T.fm);
    el.style.setProperty('--h-style', T.hs || 'normal');
  } else {
    const a = acc || ACCENTS.blue;
    el.style.setProperty('--acc-l', a[0]); el.style.setProperty('--acc-d', a[1]);
    el.dataset.look = t.look || 'auto';
  }
  el.dataset.orn = T.orn || 'none';
  el.dataset.grain = T.grain ? '1' : '';
  el.dataset.glow = T.glow ? '1' : '';
  el.dataset.themeId = t.id && THEMES[t.id] ? t.id : 'scen';
}
function thumb(slide, deck, images, i) {
  const wrap = document.createElement('div');
  wrap.className = 'scen static sc-thumb';
  applyTheme(wrap, deck.theme);
  const im = images || {};
  wrap.innerHTML = `<div class="sc-stage">${renderSlide(slide, i || 0, deck, r => resolve(r, im))}</div>`;
  const sec = wrap.querySelector('.slide'); sec.classList.add('active');
  sec.querySelectorAll('[data-step]').forEach(el => {
    el.classList.add('in');
    el.classList.remove('step-current', 'step-past');
  });
  applyDramaturgy(sec, Number.POSITIVE_INFINITY, true);
  fitThumb(wrap);
  return wrap;
}
/* Alla bilder en bild använder: bild:, fria lager och bildfält i punkter (t.ex. "namn | text | bilder/x.jpg"). */
const IMG_REF = /^(img:)?[^|\s][^|]*\.(jpe?g|png|webp|gif|svg|avif)$/i;
function imagesOf(sl) {
  const out = [sl.image, sl.video, envPath(sl.env), ...(sl.layers || []).filter(l => l.type === 'bild').map(l => l.src)];
  lines(sl.items).forEach(t => String(t).split('|').slice(1).forEach(p => { p = p.trim(); if (IMG_REF.test(p)) out.push(p); }));
  return out.filter(Boolean).map(s => String(s).replace(/^img:/, ''));
}
/* YouTube-länk -> { id, start } eller null. Klarar watch?v=, youtu.be/, shorts/, live/ och embed/, och starttid som t=90, t=1m30s eller start=90. */
function youTube(url) {
  const u = String(url || '').trim();
  const m = u.match(/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtube-nocookie\.com\/embed\/|youtu\.be\/)([\w-]{11})/i);
  if (!m) return null;
  const t = u.match(/[?&#](?:t|start)=(?:(\d+)h)?(?:(\d+)m)?(\d+)?s?(?:&|#|$)/i);
  return { id: m[1], start: t ? (+t[1] || 0) * 3600 + (+t[2] || 0) * 60 + (+t[3] || 0) : 0 };
}
function resolve(ref, images) {
  if (!ref) return '';
  if (/^(data:|blob:|https?:)/.test(ref)) return ref;
  const k = ref.replace(/^img:/, '');
  if (images && images[k]) return images[k];
  if (/\.(jpe?g|png|webp|gif|svg|avif|mp4|webm)$/i.test(k)) return k;
  return '';
}
/* ---------- telefonen ----------
   En Android-telefon med statusrad, appfält, meddelanden och inmatningsfält. Används av [mobil].
   Meddelanden: { me, sys, who, text }. Avsändarna i en grupp får var sin färg på namnet. */
const PH_COLORS = ['var(--accent-2)', 'color-mix(in srgb,var(--accent) 60%,var(--accent-2))', 'color-mix(in srgb,var(--accent-2) 45%,var(--ink))', 'color-mix(in srgb,var(--accent) 55%,var(--ink))'];
function phoneMsgs(lines_) {
  const senders = [];
  const msgs = lines_.map(({ who, text }) => {
    const w = String(who || '').trim(), me = /^du$/i.test(w), sys = /^(system|dag|datum)$/i.test(w);
    if (!me && !sys && !senders.includes(w)) senders.push(w);
    return { me, sys, who: w, text };
  });
  const group = senders.length > 1;
  msgs.forEach(m => { if (!m.me && !m.sys) { m.color = PH_COLORS[senders.indexOf(m.who) % PH_COLORS.length]; m.showName = group; } });
  return { msgs, senders, group };
}
/* o: { cls, attrs, dots, k } – extra klass, attribut på meddelandet och på skrivprickarna, ordningsnummer. */
function phoneMsg(m, o) {
  o = o || {};
  const c = o.cls ? ' ' + o.cls : '';
  if (m.sys) return `<p class="ph-sys${c}"${o.attrs || ''}>${fmt(m.text)}</p>`;
  return `<div class="ph-msg ${m.me ? 'me' : 'other'}${c}"${o.attrs || ''} style="--k:${o.k || 0}${m.color ? `;--c:${m.color}` : ''}">` +
    (m.me ? '' : `<i class="ph-dots"${o.dots || ''} aria-hidden="true"><b></b><b></b><b></b></i>`) +
    (m.showName ? `<span class="ph-name">${esc(m.who)}</span>` : '') + `<p>${fmt(m.text)}</p></div>`;
}
function phoneShell(o, feed, cls) {
  const app = plain(o.app || 'Chatt'), ini = (app.trim()[0] || 'C').toUpperCase();
  return `<div class="ph${cls ? ' ' + cls : ''}"${o.attrs || ''}><div class="ph-screen">` +
    `<div class="ph-status"><span class="ph-time">${esc(o.time || '21:47')}</span><i class="ph-cam"></i><span class="ph-icons"><i class="ph-sig"><b></b><b></b><b></b><b></b></i><i class="ph-bat"><b></b></i></span></div>` +
    `<div class="ph-appbar"><span class="ph-back" aria-hidden="true">←</span><i class="ph-avatar">${esc(ini)}</i><div class="ph-title"><b>${esc(app)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</div><span class="ph-more" aria-hidden="true">⋮</span></div>` +
    `<div class="ph-feed">${feed}</div>` +
    `<div class="ph-input"><span>Skriv ett meddelande</span><i class="ph-send"></i></div><i class="ph-nav"></i></div></div>`;
}
/* Miljö: "bilder/kurs/gata.jpg" eller "bilder/kurs/gata.mp4 | 70" (mörkning i procent). */
function envPath(v) { return String(v || '').split('|')[0].trim(); }
function envDim(v) { const n = parseFloat(String(v || '').split('|')[1]); return Number.isFinite(n) ? Math.max(0, Math.min(95, n)) : 62; }
const isVideo = s => /\.(mp4|webm|mov)(\?|$)/i.test(s) || /^data:video\//.test(s);

/* ---------- spelaren ---------- */
const PRESENT_UI = `
<div class="sc-bar"><button type="button" data-a="overview">Översikt</button><button type="button" data-a="notes">Anteckningar</button><button type="button" data-a="full">Helskärm</button><button type="button" data-a="help">?</button><button type="button" data-a="exit" class="sc-exit">Avsluta</button></div>
<div class="sc-overview" hidden><div class="sc-ov-grid"></div></div>
<div class="sc-notes" hidden><div class="n-body"></div><div class="n-meta"><span class="n-timer">0:00</span><span class="n-pos"></span><span class="n-next"></span></div></div>
<div class="sc-help" hidden><div class="panel"><h2>Tangenter</h2><dl class="sc-keys">
<dt><kbd>→</kbd> <kbd>Mellanslag</kbd></dt><dd>Nästa steg eller bild</dd><dt><kbd>←</kbd></dt><dd>Föregående</dd>
<dt><kbd>Home</kbd> <kbd>End</kbd></dt><dd>Första och sista bilden</dd><dt><kbd>O</kbd></dt><dd>Översikt</dd><dt><kbd>N</kbd></dt><dd>Anteckningar på skärmen</dd>
<dt><kbd>P</kbd></dt><dd>Talarvy i eget fönster (i sparad fil)</dd><dt><kbd>F</kbd></dt><dd>Helskärm</dd><dt><kbd>B</kbd></dt><dd>Svart skärm</dd><dt><kbd>R</kbd></dt><dd>Spela bilden igen</dd><dt><kbd>T</kbd></dt><dd>Prova nästa tema</dd><dt><kbd>1</kbd>–<kbd>9</kbd></dt><dd>Räkna röster i en omröstning</dd><dt><kbd>Esc</kbd></dt><dd>Stäng eller avsluta</dd></dl>
<button type="button" data-a="help">Stäng</button></div></div>
<div class="sc-black"></div><div class="sc-toast" role="status"></div>`;

function player(root, deck, opt) {
  opt = opt || {};
  const mode = opt.mode || 'present';
  let images = opt.images || {};
  const sc = document.createElement('div');
  sc.className = 'scen ' + mode;
  applyTheme(sc, deck.theme);
  sc.innerHTML = `<div class="sc-viewport"><div class="sc-env" aria-hidden="true"></div><canvas class="sc-bg" aria-hidden="true"></canvas><div class="sc-stage"><div class="sc-deck"></div><div class="sc-counter"></div><div class="sc-progress"></div></div></div>` + (mode === 'present' ? PRESENT_UI : '');
  if (opt.student) {
    sc.querySelector('[data-a="notes"]')?.remove();
    sc.querySelectorAll('.sc-keys dt').forEach(dt => {
      if (['N','P','T'].includes(dt.textContent.trim())) { dt.nextElementSibling?.remove(); dt.remove(); }
    });
  }
  root.innerHTML = ''; root.appendChild(sc);
  const $ = s => sc.querySelector(s);
  const vp = $('.sc-viewport'), stage = $('.sc-stage'), deckEl = $('.sc-deck');
  let slides = [], cur = -1, step = 0, scale = 1, running = [], trans = null, alive = true, autoTimer = 0, t0 = Date.now(), timers = [], themeOverride = null;
  const bg = Backdrop($('.sc-bg'), sc, () => alive && mode === 'present');
  const img = r => resolve(r, images);
  /* Miljön: samma miljö på flera bilder i rad står kvar och fortsätter röra sig, en ny miljö tonas in. */
  let envCur = null;
  function setEnv(sec) {
    const src = (sec && sec.dataset.env) || '', dim = (sec && sec.dataset.envDim) || '62';
    if (envCur && envCur.src === src) { envCur.el.style.setProperty('--env-dim', dim); return; }
    if (envCur) { const old = envCur.el; old.classList.remove('on'); setTimeout(() => old.remove(), 1500); envCur = null; }
    if (!src) return;
    const el = document.createElement('div'); el.className = 'sc-env-l'; el.style.setProperty('--env-dim', dim);
    if (isVideo(src)) { const v = document.createElement('video'); v.src = src; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute('playsinline', ''); el.appendChild(v); v.play && v.play().catch(() => {}); }
    else { const d = document.createElement('div'); d.className = 'sc-env-img'; d.style.backgroundImage = `url("${src.replace(/"/g, '%22')}")`; el.appendChild(d); }
    $('.sc-env').appendChild(el);
    void el.offsetWidth; el.classList.add('on');
    envCur = { src, el };
  }

  function build() {
    deckEl.innerHTML = deck.slides.map((s, i) => renderSlide(s, i, deck, img)).join('');
    slides = [...deckEl.children];
    slides.forEach(sec => {
      const g = new Map();
      sec.querySelectorAll('[data-step]').forEach(el => { const n = +el.dataset.step; if (!g.has(n)) g.set(n, []); g.get(n).push(el); });
      // Låt kameran stå rätt före intoningen, även vid första besöket.
      if (sec.dataset.guidedStart === 'focus') applyDramaturgy(sec, 0, false);
      sec._groups = [...g.keys()].sort((a, b) => a - b).map(k => g.get(k));
    });
  }
  function fit() {
    const r = vp.getBoundingClientRect();
    scale = Math.max(.01, Math.min(r.width / 1920, r.height / 1080));
    stage.style.setProperty('--s', scale);
    bg.resize();
  }
  const ro = G.ResizeObserver ? new ResizeObserver(fit) : null;
  if (ro) ro.observe(vp); else G.addEventListener('resize', fit);

  function stopAll() {
    syncFilms(null, 0);
    syncClips(null, 0);
    running.forEach(a => { try { a.finish(); } catch (e) {} });
    running = [];
    if (trans) { trans.forEach(a => { try { a.finish(); } catch (e) {} }); trans = null; }
    clearTimeout(autoTimer);
  }
  function setSteps(sec, n, animate, allowFilm = true) {
    const groups = sec._groups || [];
    groups.forEach((els, idx) => els.forEach(el => {
      el.classList.toggle('in', idx < n);
      el.classList.toggle('step-current', idx === n - 1);
      el.classList.toggle('step-past', idx < n - 1);
    }));
    sec.querySelectorAll('[data-dim]').forEach(box => {
      const shown = [...box.children].filter(c => c.classList.contains('in'));
      shown.forEach((c, j) => c.classList.toggle('dimmed', !sec.dataset.focus && j < shown.length - 1));
    });
    applyDramaturgy(sec, n, false);
    syncFilms(sec, n, allowFilm);
    syncClips(sec, n);
    if (sec === slides[cur] || sec.classList.contains('active')) trackFocus(sec, n);
    if (animate && n > 0 && groups[n - 1] && !reduced()) {
      groups[n - 1].forEach(el => running.push(playNamed(el, el.dataset.stepAnim || 'fade', 0)));
    }
    if (animate && n > 0 && groups[n - 1]) groups[n - 1].forEach(el => { if (el.dataset.timer) startTimer(el); });
  }
  /* A film starts only at its explicit play step. Posters remain usable in previews and exports. */
  function playFilm(v) {
    const failed = () => {
      if (!alive || !v._wanted) return;
      v._wanted = false;
      v.closest('.slide').removeAttribute('data-live-ready');
      if (mode === 'present') toast('Filmen kunde inte starta. Backa ett steg och försök igen.');
    };
    if (!v._bound) {
      v._bound = true;
      v.addEventListener('playing', () => {
        if (alive && v._wanted && !document.hidden) v.closest('.slide').dataset.liveReady = 'true';
        else v.pause();
      });
      v.addEventListener('error', failed);
    }
    v.muted = true;
    if (!v.getAttribute('src')) v.src = v.dataset.filmSrc;
    else if (v.error) v.load();
    try { const p = v.play(); if (p) p.then(() => { if (!alive || !v._wanted || document.hidden) v.pause(); }).catch(failed); }
    catch (e) { failed(); }
  }
  function syncFilms(sec, n, allowFilm = true) {
    if (sec && sec.dataset.imageMode === 'live') sec.dataset.liveState = n >= 2 ? 'playing' : n >= 1 ? 'zoom' : 'overview';
    deckEl.querySelectorAll('[data-film-src]').forEach(v => {
      const owner = v.closest('.slide');
      const focusId = v.dataset.filmFocus;
      const atFilmStep = focusId ? [...owner.querySelectorAll('.dramaturgy-current[data-image-detail-id]')].some(el => el.dataset.imageDetailId === focusId) : n >= 2;
      const want = allowFilm && owner === sec && atFilmStep && mode === 'present' && !document.hidden;
      if (want) { if (!v._wanted) { v._wanted = true; playFilm(v); } }
      else {
        v._wanted = false; v._resume = false; v.pause();
        // Behåll sista filmrutan medan scenen tonas ut. Återställ först vid återbesök.
        if (owner === sec) {
          owner.removeAttribute('data-live-ready');
          try { if (v.currentTime) v.currentTime = 0; } catch (e) {}
        }
      }
    });
  }
  /* Klipp: läget följer klicksteget (före, spelar, efter). Spelaren skapas först när klippet ska spela, och bara vid visning,
     så att miniatyrer och talarvyn aldrig spelar upp något. YouTube pausas och fortsätter via postMessage (enablejsapi). */
  const clipCmd = (f, func) => { try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*'); } catch (e) {} };
  function syncClips(sec, n) {
    deckEl.querySelectorAll('.kp-screen').forEach(box => {
      const owner = box.closest('.slide');
      const manual = !(owner._groups || []).length && owner === sec ? owner._clipManual : '';
      owner.dataset.clipState = manual || (owner === sec ? (n >= 2 ? 'after' : n >= 1 ? 'playing' : 'before') : 'before');
      if (owner !== sec) owner._clipManual = '';
      const want = owner === sec && owner.dataset.clipState === 'playing' && mode === 'present';
      const live = box.querySelector('.kp-live');
      const el = live && live.firstElementChild;
      if (want && !el) {
        let v = null;
        if (box.dataset.clipYt) {
          v = document.createElement('iframe');
          v.src = `https://www.youtube-nocookie.com/embed/${box.dataset.clipYt}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&start=${+box.dataset.clipStart || 0}`;
          v.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
          v.allowFullscreen = true; v.referrerPolicy = 'strict-origin-when-cross-origin';
          v.title = (owner.querySelector('h2') || {}).textContent || 'Klipp';
        } else if (box.dataset.clipSrc) {
          v = document.createElement('video'); v.src = box.dataset.clipSrc; v.controls = true; v.playsInline = true;
          const p = v.play(); if (p) p.catch(() => {});
        }
        if (v) live.appendChild(v);
      } else if (el) {
        if (el.tagName === 'IFRAME') clipCmd(el, want ? 'playVideo' : 'pauseVideo');
        else if (want) { const p = el.play(); if (p) p.catch(() => {}); } else el.pause();
      }
    });
  }
  /* Har man klickat i YouTube-spelaren hamnar tangenterna där. Lämna tillbaka fokus så att piltangenter och klicker fungerar. */
  const clipFocus = () => setTimeout(() => {
    const f = document.activeElement;
    if (f && f.tagName === 'IFRAME' && f.closest('.kp-live')) { f.blur(); G.focus(); }
  }, 0);
  function filmVisibility() {
    deckEl.querySelectorAll('[data-film-src]').forEach(v => {
      if (document.hidden) { v._resume = v._wanted && !v.paused; v.pause(); }
      else if (v._resume && v._wanted && alive) { v._resume = false; playFilm(v); }
    });
  }
  document.addEventListener('visibilitychange', filmVisibility);
  /* Var i scenen ligger fokus just nu? Används av bakgrunden Fokusljus.
     Dramaturgimallar anger målet själva; övriga mallar följer senaste klicksteget. */
  let focusT = 0;
  function focusGoal(sec, n) {
    if (!sec || sec.dataset.bg !== 'fokusljus') return null;
    const ds = sec.dataset.dramaturgyState;
    let els = [];
    if (ds) { if (ds !== 'focus') return null; els = [...sec.querySelectorAll('.dramaturgy-current')]; }
    else if (n > 0) els = (sec._groups || [])[n - 1] || [];
    const box = $('.sc-bg').getBoundingClientRect();
    if (!box.width || !els.length) return null;
    let l = Infinity, tp = Infinity, r = -Infinity, b = -Infinity;
    els.forEach(el => { const q = el.getBoundingClientRect(); if (q.width < 2 || q.height < 2) return; l = Math.min(l, q.left); tp = Math.min(tp, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); });
    if (!(r > l)) return null;
    const area = ((r - l) * (b - tp)) / (box.width * box.height);
    const f = Math.max(0, Math.min(1, 1.15 - area * 1.6));
    if (f < .08) return null;
    return { x: Math.max(.05, Math.min(.95, ((l + r) / 2 - box.left) / box.width)), y: Math.max(.05, Math.min(.95, ((tp + b) / 2 - box.top) / box.height)), f };
  }
  function trackFocus(sec, n) {
    if (sec.dataset.bg !== 'fokusljus') return;
    bg.focus(focusGoal(sec, n));
    clearTimeout(focusT);
    // mät igen när stegets inträdesrörelse har landat
    focusT = setTimeout(() => { if (alive && slides[cur] === sec && step === n) bg.focus(focusGoal(sec, n)); }, 520);
  }
  function stopTimers() { timers.forEach(t => { clearInterval(t.iv); try { t.a.cancel(); } catch (e) {} t.el.classList.remove('done'); const tt = t.el.querySelector('.tt'); if (tt) tt.textContent = fmtT(+t.el.dataset.timer); }); timers = []; }
  function fmtT(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function startTimer(el) {
    const secs = +el.dataset.timer || 60, arc = el.querySelector('.arc'), tt = el.querySelector('.tt');
    const a = arc ? arc.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: 100 }], { duration: secs * 1000, easing: 'linear', fill: 'forwards' }) : { cancel() {} };
    const t1 = Date.now() + secs * 1000;
    const iv = setInterval(() => { const left = (t1 - Date.now()) / 1000; if (tt) tt.textContent = fmtT(left); if (left <= 0) { clearInterval(iv); el.classList.add('done'); } }, 250);
    timers.push({ el, a, iv });
  }
  function vote(B, key, li) {
    const lis = [...B.querySelectorAll('.poll li')]; if (!lis.length) return;
    if (key === '0') lis.forEach(x => x._v = 0);
    else { const t = li || lis[+key - 1]; if (!t) return; t._v = (t._v || 0) + 1; }
    const total = lis.reduce((n, x) => n + (x._v || 0), 0);
    lis.forEach(x => { x.style.setProperty('--p', total ? (x._v || 0) / total : 0); const n = x.querySelector('.n'); if (n) n.textContent = x._v || 0; });
  }
  function entrance(sec, base, skip) {
    if (reduced()) return;
    sec.querySelectorAll('[data-anim]').forEach(el => {
      if (el.closest('[data-step]')) return;
      if (skip && skip.has(el)) return;
      running.push(...playEl(el, base));
    });
  }
  function transName(A, B, dir) {
    const src = dir < 0 ? A : B;
    let n = src.dataset.transition || 'auto';
    if (n === 'auto' || n === 'morph') n = shared(A, B).length ? 'morph' : (n === 'morph' ? 'fade' : 'fade');
    return reduced() ? (n === 'none' ? 'none' : 'fade') : n;
  }
  function shared(A, B) {
    const out = [];
    B.querySelectorAll('[data-id]').forEach(b => {
      const a = A.querySelector(`[data-id="${b.dataset.id}"]`);
      if (a && b.getBoundingClientRect().width) out.push([a, b]);
    });
    return out;
  }
  function transition(A, B, dir) {
    const name = transName(A, B, dir);
    const D = reduced() ? 250 : 850;
    const o = { duration: D, easing: EASE };
    let list = [], skip = new Set(), base = 150;
    const X = dir >= 0 ? 1 : -1;
    B.style.zIndex = 2; A.style.zIndex = 1;
    switch (name) {
      case 'none': break;
      case 'arc': {
        const o2 = { ...o, duration: D * 1.3, easing: 'cubic-bezier(.3,1,.35,1)' };
        list = [B.animate([{ transformOrigin: '50% 320%', transform: `rotate(${X * 11}deg)`, opacity: 0 }, { transformOrigin: '50% 320%', transform: 'none', opacity: 1, offset: 1 }], o2),
          A.animate([{ transformOrigin: '50% 320%', transform: 'none', opacity: 1 }, { transformOrigin: '50% 320%', transform: `rotate(${-X * 11}deg)`, opacity: 0 }], { ...o2, fill: 'forwards' })];
        base = 350; break;
      }
      case 'djup': {
        const o2 = { ...o, duration: D * 1.15, easing: 'cubic-bezier(.2,.8,.2,1)' };
        list = [B.animate([{ opacity: 0, transform: `scale(${X > 0 ? 1.07 : .93})`, filter: 'blur(18px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], o2),
          A.animate([{ opacity: 1, transform: 'none', filter: 'blur(0px)' }, { opacity: 0, transform: `scale(${X > 0 ? .93 : 1.07})`, filter: 'blur(14px)' }], { ...o2, duration: D * .8, fill: 'forwards' })];
        base = 300; break;
      }
      case 'fade': list = [B.animate([{ opacity: 0 }, { opacity: 1 }], { ...o, duration: D * .7 }), A.animate([{ opacity: 1 }, { opacity: 0 }], { ...o, duration: D * .5, fill: 'forwards' })]; break;
      case 'slide': list = [B.animate([{ transform: `translateX(${X * 100}%)` }, { transform: 'none' }], o), A.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-X * 25}%)`, opacity: 0 }], { ...o, fill: 'forwards' })]; break;
      case 'push': list = [B.animate([{ transform: `translateX(${X * 100}%)` }, { transform: 'none' }], o), A.animate([{ transform: 'none' }, { transform: `translateX(${-X * 100}%)` }], { ...o, fill: 'forwards' })]; break;
      case 'rise': list = [B.animate([{ transform: 'translateY(90px)', opacity: 0 }, { transform: 'none', opacity: 1 }], o), A.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-50px)', opacity: 0 }], { ...o, duration: D * .6, fill: 'forwards' })]; break;
      case 'zoom': list = [B.animate([{ transform: 'scale(1.08)', opacity: 0 }, { transform: 'none', opacity: 1 }], o), A.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.94)', opacity: 0 }], { ...o, duration: D * .6, fill: 'forwards' })]; break;
      case 'wipe': {
        const bIn = X > 0 ? ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'] : ['inset(0 0 0 100%)', 'inset(0 0 0 0%)'];
        const aOut = X > 0 ? ['inset(0 0 0 0%)', 'inset(0 0 0 100%)'] : ['inset(0 0% 0 0)', 'inset(0 100% 0 0)'];
        list = [B.animate([{ clipPath: bIn[0] }, { clipPath: bIn[1] }], { ...o, duration: D * 1.1, easing: 'cubic-bezier(.65,0,.35,1)' }), A.animate([{ clipPath: aOut[0] }, { clipPath: aOut[1] }], { ...o, duration: D * 1.1, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' })];
        base = 400; break;
      }
      case 'morph': {
        const M = 950;
        const pairs = shared(A, B);
        const inB = new Set();
        pairs.forEach(([a, b]) => {
          const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
          const dx = (ra.left - rb.left) / scale, dy = (ra.top - rb.top) / scale;
          let sx, sy;
          if (b.tagName === 'IMG') { sx = ra.width / rb.width; sy = ra.height / rb.height; }
          else { sx = sy = (parseFloat(getComputedStyle(a).fontSize) || 1) / (parseFloat(getComputedStyle(b).fontSize) || 1); }
          list.push(b.animate([{ transformOrigin: '0 0', transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: M, easing: EASE }));
          list.push(a.animate([{ opacity: 0 }, { opacity: 0 }], { duration: M, fill: 'forwards' }));
          skip.add(b); let p = b; while (p && p !== B) { inB.add(p); p = p.parentElement; }
        });
        list.push(A.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M * .45, fill: 'forwards' }));
        [...B.children].forEach(ch => { if (!inB.has(ch)) list.push(ch.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M * .6, delay: M * .3, fill: 'backwards' })); });
        base = 350; break;
      }
    }
    trans = list;
    if (!list.length) { A.classList.remove('active'); trans = null; }
    else Promise.all(list.map(a => a.finished.catch(() => {}))).then(() => { if (slides[cur] !== A) A.classList.remove('active'); A.style.zIndex = ''; B.style.zIndex = ''; if (trans === list) trans = null; list.forEach(a => { try { a.cancel(); } catch (e) {} }); });
    return { skip, base };
  }
  function show(i, o) {
    o = o || {};
    if (!slides.length) return;
    i = Math.max(0, Math.min(slides.length - 1, i));
    stopAll(); stopTimers();
    const A = cur >= 0 ? slides[cur] : null, B = slides[i];
    slides.forEach(s => { if (s !== A && s !== B) { s.classList.remove('active'); s.style.zIndex = ''; } });
    B.getAnimations({ subtree: true }).forEach(a => a.cancel());
    B.classList.add('active');
    const count = (B._groups || []).length;
    step = Number.isInteger(o.step) ? Math.min(count, Math.max(0,o.step)) : o.atEnd ? count : 0;
    setSteps(B, step, false, o.playCue === true);
    let base = 0, skip = null;
    if (A && A !== B && o.anim !== false) { const t = transition(A, B, o.dir || 1); base = t.base; skip = t.skip; }
    else if (A && A !== B) A.classList.remove('active');
    cur = i;
    if (o.anim !== false && !o.atEnd) entrance(B, base, skip);
    bg.set(B.dataset.bg);
    setEnv(B);
    trackFocus(B, step);
    update();
  }
  function update() {
    const n = slides.length;
    $('.sc-counter').textContent = n ? `${cur + 1} / ${n}` : '';
    $('.sc-progress').style.transform = `scaleX(${n > 1 ? cur / (n - 1) : 1})`;
    if (mode === 'present') {
      const s = deck.slides[cur] || {};
      $('.n-body').textContent = s.notes || 'Inga anteckningar för den här bilden.';
      $('.n-pos').textContent = `Bild ${cur + 1} av ${n}`;
      const nx = deck.slides[cur + 1];
      $('.n-next').textContent = nx ? 'Nästa: ' + (plain(nx.title) || LAYOUTS[nx.layout] || '') : 'Sista bilden';
      speakerSync();
    }
    opt.onChange && opt.onChange(cur, step);
  }
  function next() {
    const B = slides[cur]; if (!B) return;
    if (trans) { trans.forEach(a => { try { a.finish(); } catch (e) {} }); }
    if (step < (B._groups || []).length) { step++; setSteps(B, step, true); update(); }
    else if (cur < slides.length - 1) show(cur + 1, { dir: 1 });
    else if (mode === 'present') toast(opt.onExit ? 'Slut på presentationen. Esc avslutar.' : 'Slut på presentationen.');
  }
  function prev() {
    const B = slides[cur]; if (!B) return;
    if (step > 0) { running.forEach(a => { try { a.finish(); } catch (e) {} }); running = []; step--; setSteps(B, step, false); update(); }
    else if (cur > 0) show(cur - 1, { dir: -1, atEnd: true });
  }
  function replay() { const i = cur; const B = slides[i]; stopAll(); stopTimers(); B.getAnimations({ subtree: true }).forEach(a => a.cancel()); step = 0; setSteps(B, 0, false); entrance(B, 0); update(); }
  function autoplay() {
    replay();
    const B = slides[cur]; const n = (B._groups || []).length;
    const tick = () => { if (!alive || step >= n) return; next(); autoTimer = setTimeout(tick, 1100); };
    autoTimer = setTimeout(tick, 1500);
  }
  function toast(msg) {
    const t = $('.sc-toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2400);
  }

  /* ----- visningsläge ----- */
  let keyH, idleT, spk = null, timerIv = 0;
  function overview(open) {
    const ov = $('.sc-overview'); if (!ov) return;
    const on = open == null ? ov.hidden : open;
    if (on) {
      const grid = ov.querySelector('.sc-ov-grid'); grid.innerHTML = '';
      deck.slides.forEach((s, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sc-ov-item' + (i === cur ? ' current' : '');
        b.appendChild(thumb(s, deck, images, i));
        const l = document.createElement('span'); l.textContent = `${i + 1}  ${plain(s.title) || LAYOUTS[s.layout]}`; b.appendChild(l);
        b.onclick = () => { overview(false); show(i, { dir: i >= cur ? 1 : -1 }); };
        grid.appendChild(b);
      });
      ov.hidden = false; const c = grid.querySelector('.current'); c && c.focus(); c && c.scrollIntoView({ block: 'center' });
    } else ov.hidden = true;
  }
  function notes(open) { if (opt.student) return; const n = $('.sc-notes'); if (n) n.hidden = open == null ? !n.hidden : !open; }
  function help(open) { const n = $('.sc-help'); if (n) n.hidden = open == null ? !n.hidden : !open; }
  function full() {
    const d = document;
    try {
      if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      else { const r = (sc.requestFullscreen || sc.webkitRequestFullscreen); const p = r && r.call(sc); if (p && p.catch) p.catch(() => toast('Helskärm går inte här.')); if (!r) toast('Helskärm går inte här.'); }
    } catch (e) { toast('Helskärm går inte här.'); }
  }
  function speaker() {
    if (opt.student) return;
    if (!opt.speaker) { toast('Talarvyn finns i den sparade filen. Här: tryck N för anteckningar.'); return; }
    if (spk && !spk.closed) { spk.focus(); return; }
    spk = G.open('', 'scen-talarvy', 'width=1100,height=720');
    if (!spk) { toast('Fönstret blockerades. Tillåt popup-fönster och tryck P igen.'); return; }
    const css = (document.getElementById('scen-engine-css') || {}).textContent || '';
    spk.document.open();
    spk.document.write(`<!doctype html><html lang="sv"><head><meta charset="utf-8"><title>Talarvy</title><style>${css}
body{margin:0;background:#0B1322;color:#E7EDF7;font:16px/1.5 system-ui,sans-serif;height:100vh;display:grid;grid-template:auto 1fr/3fr 2fr;gap:20px;padding:20px;box-sizing:border-box}
header{grid-column:1/-1;display:flex;gap:24px;align-items:baseline}#t{font-size:34px;font-weight:650;font-variant-numeric:tabular-nums}#pos{color:#8E9AB3}
.cur,.nx{min-height:0}.lab{color:#8E9AB3;font-size:13px;margin:0 0 6px}#notes{font-size:22px;white-space:pre-wrap;overflow:auto}
button{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #26345A;background:#131E35;color:inherit;cursor:pointer}</style></head>
<body><header><span id="t">0:00</span><span id="pos"></span><button id="pv">←</button><button id="nx">→</button><button id="rs">Nollställ tid</button></header>
<div class="cur"><p class="lab">Nu</p><div id="c"></div><p class="lab" style="margin-top:14px">Anteckningar</p><div id="notes"></div></div><div class="nx"><p class="lab">Nästa</p><div id="n"></div></div></body></html>`);
    spk.document.close();
    spk.document.getElementById('pv').onclick = () => prev();
    spk.document.getElementById('nx').onclick = () => next();
    spk.document.getElementById('rs').onclick = () => { t0 = Date.now(); };
    spk.document.addEventListener('keydown', e => keyH && keyH(e));
    speakerSync();
  }
  function speakerSync() {
    if (!spk || spk.closed) return;
    const d = spk.document; const c = d.getElementById('c'), n = d.getElementById('n'); if (!c) return;
    c.innerHTML = ''; n.innerHTML = '';
    const imp = (el) => d.importNode(el, true);
    const s = deck.slides[cur]; if (s) { const th = thumb(s, deck, images, cur); c.appendChild(imp(th)); }
    const nx = deck.slides[cur + 1]; if (nx) n.appendChild(imp(thumb(nx, deck, images, cur + 1))); else n.textContent = 'Sista bilden';
    [c, n].forEach(box => box.querySelectorAll('.sc-thumb').forEach(tb => { const w = box.getBoundingClientRect().width; tb.style.setProperty('--s', w / 1920); }));
    d.getElementById('notes').textContent = (s && s.notes) || '';
    d.getElementById('pos').textContent = `Bild ${cur + 1} av ${slides.length} · steg ${step} av ${(slides[cur]._groups || []).length}`;
  }
  function tickTimer() {
    const s = Math.floor((Date.now() - t0) / 1000), txt = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    const el = $('.n-timer'); if (el) el.textContent = txt;
    if (spk && !spk.closed) { const t = spk.document.getElementById('t'); if (t) t.textContent = txt; }
  }
  if (mode === 'present') {
    if (!opt.onExit) { const x = $('.sc-exit'); x && x.remove(); }
    keyH = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const k = e.key;
      const ovOpen = !$('.sc-overview').hidden;
      if (k === 'Escape') {
        if (!$('.sc-help').hidden) help(false); else if (ovOpen) overview(false); else if ($('.sc-black').classList.contains('on')) $('.sc-black').classList.remove('on'); else if (opt.onExit) opt.onExit(cur);
        e.preventDefault(); return;
      }
      if (ovOpen) return;
      const black = $('.sc-black');
      if (black.classList.contains('on') && k !== 'b' && k !== 'B') { black.classList.remove('on'); e.preventDefault(); return; }
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(k)) { next(); e.preventDefault(); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { prev(); e.preventDefault(); }
      else if (k === 'Home') show(0, { dir: -1 });
      else if (k === 'End') show(slides.length - 1, { dir: 1 });
      else if (k === 'o' || k === 'O') overview();
      else if (k === 'n' || k === 'N') notes();
      else if (k === 'p' || k === 'P') speaker();
      else if (k === 'f' || k === 'F') full();
      else if (k === 'b' || k === 'B') black.classList.toggle('on');
      else if (k === 'r' || k === 'R') replay();
      else if (/^[0-9]$/.test(k) && slides[cur] && slides[cur].dataset.layout === 'poll') vote(slides[cur], k);
      else if (!opt.student && (k === 't' || k === 'T')) {
        const ids = Object.keys(THEMES); const now = themeOverride || (deck.theme && deck.theme.id) || 'scen';
        themeOverride = ids[(ids.indexOf(now) + 1) % ids.length];
        applyTheme(sc, Object.assign({}, deck.theme, { id: themeOverride, accent: 'auto' })); bg.refresh();
        toast('Tema: ' + THEMES[themeOverride].name + ' (bara nu, sparas inte)');
      }
      else if (k === '?') help();
    };
    G.addEventListener('keydown', keyH);
    G.addEventListener('blur', clipFocus);
    sc.addEventListener('click', e => {
      const a = e.target.closest('[data-a]');
      if (a) { const f = { overview: () => overview(), notes: () => notes(), full, help: () => help(), exit: () => opt.onExit && opt.onExit(cur) }[a.dataset.a]; f && f(); e.stopPropagation(); return; }
      if (e.target.closest('.sc-overview,.sc-notes,.sc-help')) return;
      if (e.target.closest('.sc-black')) { $('.sc-black').classList.remove('on'); return; }
      const kp = e.target.closest('.kp-play');
      if (kp && slides[cur] && slides[cur].contains(kp)) {
        const B = slides[cur];
        if ((B._groups || []).length) { if (step === 0) next(); }
        else { B._clipManual = 'playing'; syncClips(B, step); }
        return;
      }
      if (e.target.closest('a,button,input,select,textarea')) return;
      const pl = e.target.closest('.poll li');
      if (pl) { vote(slides[cur], '', pl); return; }
      const r = vp.getBoundingClientRect();
      if (e.clientX < r.left + r.width * .22) prev(); else next();
    });
    let sx = null, sy = null;
    vp.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; sc.classList.add('touch'); } });
    vp.addEventListener('pointerup', e => {
      if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); dx < 0 ? next() : prev(); sc._swiped = Date.now(); }
    });
    sc.addEventListener('click', e => { if (sc._swiped && Date.now() - sc._swiped < 400) e.stopImmediatePropagation(); }, true);
    const wake = () => { sc.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => sc.classList.add('idle'), 2600); };
    sc.addEventListener('pointermove', wake); wake();
    timerIv = setInterval(tickTimer, 1000);
  }

  build(); fit();
  show(opt.start || 0, { anim: mode === 'present' && !opt.startStep, atEnd: mode === 'preview', step:opt.startStep, playCue:opt.startStep > 0 });
  if (mode === 'present' && opt.hint !== false && !(['gymmet', 'labbet'].includes(sc.dataset.themeId) && deck.slides[cur]?.layout === 'title')) setTimeout(() => toast('→ eller klick går vidare · ? visar tangenter'), 600);

  return {
    el: sc,
    go(i, o) { show(i, Object.assign({ dir: i >= cur ? 1 : -1 }, o || {})); },
    next, prev, replay, autoplay,
    index: () => cur, step: () => step,
    steps: () => (slides[cur] && slides[cur]._groups || []).length,
    setDeck(d, imgs, keep) {
      deck = d; if (imgs) images = imgs; applyTheme(sc, deck.theme); bg.refresh();
      const at = Math.min(keep == null ? cur : keep, deck.slides.length - 1);
      stopAll(); cur = -1; build(); if (at >= 0) show(at, { anim: false, atEnd: mode === 'preview' });
    },
    setImages(imgs) { images = imgs; },
    toast,
    destroy() {
      alive = false; stopAll(); stopTimers(); bg.stop(); ro && ro.disconnect(); clearInterval(timerIv); clearTimeout(idleT);
      document.removeEventListener('visibilitychange', filmVisibility);
      G.removeEventListener('blur', clipFocus);
      if (keyH) G.removeEventListener('keydown', keyH);
      if (spk && !spk.closed) spk.close();
      root.innerHTML = '';
    }
  };
}

function exportData(deck, images, student) {
  // Copy content so student export never removes notes from the working original.
  const slides = JSON.parse(JSON.stringify(deck.slides || []));
  if (student) slides.forEach(sl => { delete sl.notes; });
  return { v: 3, title: deck.title, theme: deck.theme, slides, templates: deck.templates || {}, images: images || {}, audience: student ? 'student' : 'teacher', exportedAt: new Date().toISOString() };
}
function standalone(deck) {
  document.documentElement.lang = 'sv';
  const root = document.getElementById('scen-root');
  const imgs = deck.images || {};
  const start = Math.max(0, (parseInt((location.hash || '').slice(1), 10) || 1) - 1);
  return player(root, deck, { mode: 'present', images: imgs, speaker: deck.audience !== 'student', student: deck.audience === 'student', start, onChange(i) { try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) {} } });
}

G.Scen = { exportData, player, thumb, renderSlide, standalone, applyTheme, applyDramaturgy, dramaturgyPhase, dramaturgyTarget, normalizeImageDirection, imageBrief, normalizeTextDirection, fmt, plain, esc, hash, lines, resolve, imagesOf, cleanHtml, cleanCss, fontUrl, THEMES, ACCENTS, LAYOUTS, TRANSITIONS, BACKGROUNDS, TITLE_ANIMS, BODY_ANIMS, FOCUS_STYLES, version: '3.0' };
})(window);

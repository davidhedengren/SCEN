const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');const root=path.resolve(__dirname,'..');global.window=global;vm.runInThisContext(fs.readFileSync(path.join(root,'src/engine.js'),'utf8'));
const deck={title:'Exempel',theme:{id:'scen'},slides:[{layout:'question',title:'Fråga',notes:'PRIVATE_NOTE_482',answer:'Svar',focus:'soft',layers:[{type:'text',text:'Synligt'}]}]};
const snapshot=JSON.stringify(deck),student=Scen.exportData(deck,{photo:'data:image/png;base64,abc'},true),teacher=Scen.exportData(deck,{},false);
assert.equal(JSON.stringify(deck),snapshot);assert(!JSON.stringify(student).includes('PRIVATE_NOTE_482'));assert.equal(teacher.slides[0].notes,'PRIVATE_NOTE_482');assert.equal(student.slides[0].answer,'Svar');assert.equal(student.audience,'student');assert(student.images.photo);
const html=fs.readFileSync(path.join(root,'dist/fem-redaktionella-elev.html'),'utf8');const data=JSON.parse(html.match(/id="scen-data">([\s\S]*?)<\/script>/)[1]);assert.equal(data.audience,'student');assert(data.slides.every(s=>!('notes' in s)));assert(!html.includes('function exportDeck('));assert(!html.includes('id="expStudent"'));assert(html.includes('student: deck.audience'));
console.log('OK: student export omits notes, preserves original and presentation content; standalone contains player without editor.');

const manus = vm.runInThisContext(fs.readFileSync(path.join(root, 'src/manus.js'), 'utf8') + '\nManus');
assert.equal(manus.shareHead(deck), '');
for (const link of ['javascript:alert(1)', 'http://example.org/a.html', 'https://example.org/a.html?private=1']) {
  assert.equal(manus.applyMeta({}, { delningslänk: link }).shareUrl, undefined);
}
const shared = { title: 'Rörelse & "fart"', slides: [{text: 'Läs <mer>'}], shareUrl: 'https://example.org/a.html' };
assert(manus.shareHead(shared).includes('Rörelse &amp; &quot;fart&quot;'));
assert(manus.shareHead(shared).includes('Läs &lt;mer&gt;'));
for (const name of ['kunskapsgymmet-elev', 'kunskapsgymmet-larare', 'uppgiftslabbet']) {
  const { slides, meta } = manus.parse(fs.readFileSync(path.join(root, 'presentationer', name + '.md'), 'utf8'));
  const original = manus.applyMeta({ slides }, meta);
  assert.equal(original.shareUrl, 'https://davidhedengren.github.io/SCEN/dist/' + name + '.html');
  const file = fs.readFileSync(path.join(root, 'dist', name + '.html'), 'utf8');
  assert(file.slice(0, 4096).includes(manus.shareHead(original)), name);
  assert(file.includes('property="og:image" content="' + original.shareUrl.replace(/\.html$/, '.png') + '"'));
  const png = fs.readFileSync(path.join(root, 'dist', name + '.png'));
  assert.equal(png.toString('ascii', 1, 4), 'PNG');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  const published = JSON.parse(file.match(/id="scen-data">([\s\S]*?)<\/script>/)[1]);
  assert.equal(published.audience, 'student');
  assert.deepEqual(published.slides, Scen.exportData(original, {}, true).slides);
}
console.log('OK: delningslänkar, förhandsbilder och publicerade presentationer utan anteckningar.');

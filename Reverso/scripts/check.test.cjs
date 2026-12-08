const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const core = require('../public/core.js');
const context = {}; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/data.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/data-12.js'), 'utf8'), context);
const decks = JSON.parse(JSON.stringify(context.REVERSO_DECKS));
const deck = JSON.parse(JSON.stringify(context.REVERSO_DECKS[0]));
test('50 tarjetas únicas con respuestas, ejemplos y ocho bloques cubiertos', () => {
  assert.equal(deck.cards.length, 50); assert.equal(new Set(deck.cards.map(c => c.id)).size, 50);
  assert.equal(new Set(deck.cards.map(c => c.question.toLocaleLowerCase('es').trim())).size, 50);
  assert.equal(new Set(deck.cards.map(c => c.chapter)).size, 8);
  for (const [i,c] of deck.cards.entries()) { assert.equal(c.rank, i + 1); assert.ok(c.question.length > 15); assert.ok(c.answer.length > 10); assert.ok(c.example.length > 10); assert.ok(deck.chapters.some(ch => ch.id === c.chapter && ch.url.startsWith('https://app.notion.com/p/'))); }
});
test('Los filtros combinan bloque, repaso y guardadas sin mezclar tarjetas', () => {
  const state = core.fresh(); state.ratings['t11-002'] = 'again'; state.ratings['t11-003'] = 'known'; state.ratings['t11-009'] = 'again'; state.saved = ['t11-002', 't11-009']; state.chapter = '02'; state.mode = 'again';
  assert.deepEqual(core.select(deck.cards,state).map(c => c.id), ['t11-002']); state.mode = 'saved'; assert.deepEqual(core.select(deck.cards,state).map(c => c.id), ['t11-002']); state.chapter = 'all'; assert.equal(core.select(deck.cards,state).length,2);
});
test('Una tarjeta aprendida sale de Por repasar', () => {
  const state=core.fresh(); state.mode='again'; state.ratings['t11-001']='again'; assert.equal(core.select(deck.cards,state).length,1); state.ratings['t11-001']='known'; assert.equal(core.select(deck.cards,state).length,0);
});
test('Se restaura el progreso; entradas desconocidas o corruptas se descartan', () => {
  const input={ratings:{'t11-001':'known','t11-002':'again','unknown':'known','t11-003':'wrong'},saved:['t11-001','t11-001','unknown'],lastId:'t11-002',chapter:'02',mode:'saved',shuffled:true,order:['t11-002','t11-002','unknown']};
  const state=core.restore(JSON.stringify(input),deck.cards,deck.chapters); assert.deepEqual(state.ratings,{'t11-001':'known','t11-002':'again'}); assert.deepEqual(state.saved,['t11-001']); assert.equal(state.lastId,'t11-002'); assert.equal(state.order.length,50); assert.equal(state.order[0],'t11-002'); assert.deepEqual(core.restore('{bad',deck.cards,deck.chapters),core.fresh());
});
test('Mezclar no duplica ni elimina preguntas; el orden esencial se recupera', () => {
  const ids=deck.cards.map(c=>c.id); const mixed=core.shuffle(ids,()=>.2); assert.equal(new Set(mixed).size,50); assert.notDeepEqual(mixed,ids); const state=core.fresh(); state.shuffled=true; state.order=mixed; assert.deepEqual(core.select(deck.cards,state).map(c=>c.id),mixed); state.shuffled=false; assert.deepEqual(core.select(deck.cards,state).map(c=>c.id),ids);
});
test('Recursos y enlaces locales compatibles con una subcarpeta de GitHub Pages', () => {
  const root=path.join(__dirname,'../public'); const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  for (const match of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)) assert.ok(fs.existsSync(path.join(root,match[1])));
  assert.ok(!/(?:src|href)="\/(?!\/)/.test(html));
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8')); assert.equal(manifest.scope,'./'); assert.equal(manifest.start_url,'./index.html');
});

test('Dos temas, 100 preguntas únicas, 50 por tema y todos los capítulos cubiertos', () => {
  assert.deepEqual(decks.map(d=>d.number), [11,12]);
  const all=decks.flatMap(d=>d.cards);
  assert.equal(new Set(all.map(c=>c.id)).size,100);
  assert.equal(new Set(all.map(c=>c.question.toLocaleLowerCase('es').trim())).size,100);
  for(const d of decks) {
    assert.equal(d.cards.length,50);
    assert.equal(new Set(d.cards.map(c=>c.chapter)).size,d.chapters.length);
    for(const [i,c] of d.cards.entries()) {
      assert.equal(c.rank,i+1); assert.ok(c.id.startsWith('t'+d.number+'-'));
      assert.ok(c.question.length>15 && c.answer.length>10 && c.example.length>10);
      assert.ok(d.chapters.some(ch=>ch.id===c.chapter && ch.url.startsWith('https://app.notion.com/p/')));
    }
  }
});
test('Restaurar cada tema conserva sus marcas y descarta las del otro tema', () => {
  const raw=JSON.stringify({ratings:{'t11-001':'known','t12-001':'again'},saved:['t11-002','t12-003'],lastId:'t12-003'});
  const a=core.restore(raw,decks[0].cards,decks[0].chapters);
  const b=core.restore(raw,decks[1].cards,decks[1].chapters);
  assert.deepEqual(a.ratings,{'t11-001':'known'}); assert.deepEqual(a.saved,['t11-002']);
  assert.deepEqual(b.ratings,{'t12-001':'again'}); assert.deepEqual(b.saved,['t12-003']); assert.equal(b.lastId,'t12-003');
});

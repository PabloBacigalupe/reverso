(() => {
  'use strict';
  const decks = globalThis.REVERSO_DECKS;
  const core = globalThis.ReversoCore;
  const $ = id => document.getElementById(id);
  let deck, key, state, cards, index;
  let flipped = false, complete = false, storageWarning = false, toastTimer;
  for (const item of decks) {
    const opt = document.createElement('option'); opt.value = item.id;
    opt.textContent = 'Tema ' + item.number + ' · ' + item.title;
    $('deckSelect').append(opt);
  }
  function loadDeck(id) {
    deck = decks.find(item => item.id === id) || decks[0];
    key = 'reverso.v1.' + deck.id;
    let raw = null;
    try { raw = localStorage.getItem(key); localStorage.setItem('reverso.activeDeck', deck.id); } catch { /* Storage is optional. */ }
    state = core.restore(raw, deck.cards, deck.chapters);
    cards = core.select(deck.cards, state);
    index = Math.max(0, cards.findIndex(c => c.id === state.lastId));
    complete = false; flipped = false;
    $('deckSelect').value = deck.id;
    $('chapterSelect').replaceChildren();
    const all = document.createElement('option'); all.value = 'all'; all.textContent = 'Todos los bloques'; $('chapterSelect').append(all);
    for (const chapter of deck.chapters) {
      const opt = document.createElement('option'); opt.value = chapter.id;
      opt.textContent = deck.number + '.' + Number(chapter.id) + ' · ' + chapter.title;
      $('chapterSelect').append(opt);
    }
    $('chapterSelect').value = state.chapter;
    $('themePill').textContent = 'TEMA ' + deck.number;
    $('deckTitle').replaceChildren(document.createTextNode(deck.title));
    const dot = document.createElement('span'); dot.className = 'title-dot'; dot.textContent = '.'; $('deckTitle').append(dot);
    document.title = 'Reverso · ' + deck.title;
    clearTimeout(toastTimer); $('toast').classList.remove('visible');
    render();
  }
  function toast(message) { $('toast').textContent = message; $('toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('visible'), 2300); }
  function persist() { try { localStorage.setItem(key, JSON.stringify(state)); } catch { if (!storageWarning) { toast('Este navegador no permite guardar el avance.'); storageWarning = true; } } }
  function totals() {
    const known = deck.cards.filter(c => state.ratings[c.id] === 'known').length;
    const again = deck.cards.filter(c => state.ratings[c.id] === 'again').length;
    $('knownCount').textContent = known; $('deckCount').textContent = '/ ' + deck.cards.length;
    $('progressRing').style.setProperty('--progress', (known / deck.cards.length * 100) + '%');
    $('progressCaption').textContent = known === deck.cards.length ? 'Todo el mazo aprendido.' : known ? (deck.cards.length - known) + ' conceptos por afianzar.' : 'Cada tarjeta cuenta.';
    $('allCount').textContent = deck.cards.length; $('againCount').textContent = again; $('savedCount').textContent = state.saved.length;
    $('reviewBtn').disabled = again === 0;
    return { known, again };
  }
  function render() {
    $('flashcard').classList.add('instant');
    const counts = totals();
    document.querySelectorAll('[data-mode]').forEach(button => { const active = button.dataset.mode === state.mode; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
    $('shuffleBtn').setAttribute('aria-pressed', String(state.shuffled));
    $('shuffleBtn').lastChild.textContent = state.shuffled ? 'Orden esencial' : 'Mezclar';
    $('orderLabel').lastChild.textContent = state.shuffled ? ' Orden aleatorio' : ' Esenciales primero';
    $('completeView').hidden = !complete;
    $('cardView').hidden = complete || !cards.length;
    $('emptyView').hidden = complete || !!cards.length;
    if (complete) { $('completeText').textContent = `En este tema ya sabes ${counts.known} de ${deck.cards.length} tarjetas y has marcado ${counts.again} para repasar. Puedes volver al mazo cuando quieras.`; return; }
    if (!cards.length) {
      $('emptyTitle').textContent = state.mode === 'saved' ? 'Tus favoritas, aquí.' : state.mode === 'again' ? 'Un espacio para reforzar.' : 'Sin tarjetas en este bloque.';
      $('emptyText').textContent = state.mode === 'saved' ? 'Guarda tarjetas con el marcador para reunirlas aquí. Si has elegido un bloque, prueba a verlos todos.' : state.mode === 'again' ? 'Aquí aparecerán las tarjetas que marques con «Quiero repasarla». Puedes empezar con el mazo completo.' : 'Cambia el filtro para seguir estudiando.';
      return;
    }
    index = Math.min(Math.max(0, index), cards.length - 1);
    const card = cards[index], chapter = deck.chapters.find(c => c.id === card.chapter);
    state.lastId = card.id;
    $('questionText').textContent = card.question; $('answerText').textContent = card.answer; $('exampleText').textContent = card.example;
    $('questionChapter').textContent = `${deck.number}.${Number(chapter.id)} / ${chapter.title}`; $('answerChapter').textContent = `${deck.number}.${Number(chapter.id)} / ${chapter.title}`;
    $('sourceLink').href = chapter.url;
    $('positionLabel').replaceChildren(document.createTextNode(String(index + 1) + ' '));
    const tail = document.createElement('span'); tail.textContent = 'de ' + cards.length; $('positionLabel').append(tail);
    $('prevBtn').disabled = index === 0; $('nextBtn').textContent = index === cards.length - 1 ? 'Terminar' : 'Siguiente';
    const saved = state.saved.includes(card.id); $('bookmarkBtn').setAttribute('aria-pressed', String(saved)); $('bookmarkBtn').setAttribute('aria-label', saved ? 'Quitar de guardadas' : 'Guardar tarjeta');
    const rating = state.ratings[card.id]; $('cardStatus').textContent = rating === 'known' ? '✓ Ya la sabes' : rating === 'again' ? 'Marcada para repasar' : 'Sin repasar'; $('cardStatus').className = rating ? 'status-' + rating : '';
    setFlip(false); persist();
    requestAnimationFrame(() => requestAnimationFrame(() => $('flashcard').classList.remove('instant')));
  }
  function setFlip(value) {
    flipped = value;
    $('flashcard').classList.toggle('flipped', value); $('flashcard').setAttribute('aria-pressed', String(value));
    $('frontFace').setAttribute('aria-hidden', String(value)); $('backFace').setAttribute('aria-hidden', String(!value));
    const current = cards[index];
    $('flashcard').setAttribute('aria-label', value ? `Respuesta: ${current?.answer || ''} ${current?.example || ''}. Volver a la pregunta.` : `${current?.question || ''} Mostrar respuesta.`);
    $('againBtn').disabled = !value; $('knownBtn').disabled = !value; $('sourceLink').hidden = !value;
    $('recallPrompt').textContent = value ? '¿Cómo te ha ido? Tú eliges qué necesitas reforzar.' : 'Piensa tu respuesta antes de voltear la tarjeta.';
  }
  function goNext() { if (index < cards.length - 1) index++; else complete = true; render(); }
  function resetView() { complete = false; cards = core.select(deck.cards, state); index = 0; render(); persist(); }
  function rate(value) {
    if (!flipped || !cards.length) return;
    const card = cards[index];
    const nextId = cards[index + 1]?.id;
    state.ratings[card.id] = value;
    persist();
    toast(value === 'known' ? 'Un concepto más aprendido.' : 'Guardada en «Por repasar».');
    cards = core.select(deck.cards, state);
    if (nextId) { const next = cards.findIndex(c => c.id === nextId); index = next >= 0 ? next : Math.min(index, Math.max(0, cards.length - 1)); }
    else complete = true;
    render();
    (complete ? $('restartBtn') : $('flashcard')).focus({ preventScroll: true });
  }
  $('deckSelect').addEventListener('change', event => { persist(); loadDeck(event.target.value); });
  $('flashcard').addEventListener('click', () => setFlip(!flipped));
  $('prevBtn').addEventListener('click', () => { if (index > 0) { index--; render(); } });
  $('nextBtn').addEventListener('click', goNext);
  $('againBtn').addEventListener('click', () => rate('again'));
  $('knownBtn').addEventListener('click', () => rate('known'));
  document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => { state.mode = button.dataset.mode; resetView(); }));
  $('chapterSelect').addEventListener('change', event => { state.chapter = event.target.value; resetView(); });
  $('shuffleBtn').addEventListener('click', () => { state.shuffled = !state.shuffled; state.order = state.shuffled ? core.shuffle(deck.cards.map(c => c.id)) : []; resetView(); });
  $('bookmarkBtn').addEventListener('click', () => {
    const card = cards[index]; if (!card) return;
    const wasSaved = state.saved.includes(card.id), wasFlipped = flipped;
    state.saved = wasSaved ? state.saved.filter(id => id !== card.id) : [...state.saved, card.id];
    cards = core.select(deck.cards, state); render(); if (cards[index]?.id === card.id) setFlip(wasFlipped); persist();
    toast(wasSaved ? 'Tarjeta retirada de guardadas.' : 'Tarjeta guardada.');
  });
  function showAll() { state.mode = 'all'; state.chapter = 'all'; $('chapterSelect').value = 'all'; resetView(); }
  $('emptyAction').addEventListener('click', showAll);
  $('restartBtn').addEventListener('click', resetView);
  $('reviewBtn').addEventListener('click', () => { state.mode = 'again'; state.chapter = 'all'; $('chapterSelect').value = 'all'; resetView(); });
  $('helpBtn').addEventListener('click', () => $('helpDialog').showModal());
  document.querySelectorAll('.close-dialog').forEach(button => button.addEventListener('click', () => $('helpDialog').close()));
  $('resetBtn').addEventListener('click', () => $('resetDialog').showModal());
  $('cancelReset').addEventListener('click', () => $('resetDialog').close());
  $('confirmReset').addEventListener('click', () => { state = core.fresh(); $('chapterSelect').value = 'all'; $('resetDialog').close(); resetView(); toast('Tu mazo vuelve a empezar.'); });
  document.addEventListener('keydown', event => {
    if (document.querySelector('dialog[open]') || ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName) || complete || !cards.length || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); goNext(); }
    if (event.key === 'ArrowLeft' && index > 0) { event.preventDefault(); index--; render(); }
    if (event.code === 'Space' && !['BUTTON','A'].includes(document.activeElement.tagName)) { event.preventDefault(); setFlip(!flipped); }
  });
  let activeDeck = null;
  try { activeDeck = localStorage.getItem('reverso.activeDeck'); } catch { /* Use the first theme. */ }
  loadDeck(activeDeck);
  if ('serviceWorker' in navigator && ['https:', 'http:'].includes(location.protocol)) navigator.serviceWorker.register('./sw.js').catch(() => { /* Online study remains available. */ });
})();

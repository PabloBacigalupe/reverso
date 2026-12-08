/* Pure state helpers, shared by the app and its checks. */
(function (root) {
  const fresh = () => ({ ratings: {}, saved: [], lastId: null, chapter: 'all', mode: 'all', shuffled: false, order: [] });
  function restore(raw, cards, chapters) {
    const state = fresh();
    try {
      const input = JSON.parse(raw);
      if (!input || typeof input !== 'object') return state;
      const ids = new Set(cards.map(c => c.id));
      for (const [id, value] of Object.entries(input.ratings || {})) if (ids.has(id) && ['known', 'again'].includes(value)) state.ratings[id] = value;
      state.saved = [...new Set((Array.isArray(input.saved) ? input.saved : []).filter(id => ids.has(id)))];
      state.lastId = ids.has(input.lastId) ? input.lastId : null;
      state.chapter = chapters.some(c => c.id === input.chapter) ? input.chapter : 'all';
      state.mode = ['all', 'again', 'saved'].includes(input.mode) ? input.mode : 'all';
      if (input.shuffled && Array.isArray(input.order)) {
        state.shuffled = true;
        state.order = [...new Set(input.order.filter(id => ids.has(id)))];
        cards.forEach(c => { if (!state.order.includes(c.id)) state.order.push(c.id); });
      }
    } catch { /* Corrupt or unavailable storage starts a clean session. */ }
    return state;
  }
  function select(cards, state) {
    const order = new Map(state.order.map((id, i) => [id, i]));
    return cards.filter(c => (state.chapter === 'all' || c.chapter === state.chapter) && (state.mode !== 'again' || state.ratings[c.id] === 'again') && (state.mode !== 'saved' || state.saved.includes(c.id))).sort((a, b) => state.shuffled ? (order.get(a.id) ?? 9999) - (order.get(b.id) ?? 9999) : a.rank - b.rank);
  }
  function shuffle(ids, random = Math.random) {
    const result = [...ids];
    for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
    return result;
  }
  const api = { fresh, restore, select, shuffle };
  root.ReversoCore = api;
  if (typeof module !== 'undefined') module.exports = api;
})(globalThis);

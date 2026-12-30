//@@music
/* ---------- لحن الدخولية: يبدأ من ضربة العنوان ---------- */
const Mus = {
  decode(b) { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; return new Promise((ok, no) => { const p = new O(2, 1, 44100).decodeAudioData(b, ok, no); p && p.catch && p.catch(no); }); },
  async load() { const r = await fetch('theme.mp3'); if (!r.ok) throw Error(r.status); return this.decode(await r.arrayBuffer()); }
};
//@@end

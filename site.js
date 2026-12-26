'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
// ---- הפעמון: לחיצה מנגנת את ההנפשה שוב
$('#bell').onclick = () => { const a = $('#bell').querySelector('svg'); a.replaceWith(a.cloneNode(true)); };
// ---- צילומי המסך
const ALT = { main: $('#shot').alt, dark: 'אותו מסך במראה כהה.', break: 'המסך בזמן הפסקת קפה: ההתראות מושהות, ואפשר להאריך או לקצר את ההפסקה.', purim: 'המסך בפורים: צבעים סגולים, מסכות וכובעים נופלים.' };
const shot = b => { $$('[data-s]').forEach(x => x.setAttribute('aria-pressed', x === b)); const i = $('#shot'); i.src = 'img/' + b.dataset.s + '.webp'; i.alt = ALT[b.dataset.s]; };
$$('[data-s]').forEach(b => b.onclick = () => shot(b));
// בלבן על שחור מוצג הצילום הכהה, כדי שלא יסנוור
let wasDark = false;
const calm = () => { const c = document.documentElement.classList.contains('contrast'); if (c !== wasDark) { wasDark = c; shot($(`[data-s=${c ? 'dark' : 'main'}]`)); } };
new MutationObserver(calm).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); calm();
// ---- חגים, אותו קוד כמו בתוכנה
const paths = m => m.map(p => `<path d="${p.d}" fill="${p.f}" stroke="${p.k}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
$('#pick').innerHTML = HOL.map((h, i) => `<button data-h="${i}"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 40 40">${paths(M[h.i || h.m[0]])}</svg>${h.n}</button>`).join('');
function holiday(i) {
  const h = HOL[i]; $('#holt').textContent = h.g; $('#holt').style.color = PAL[h.n].split(' ')[0];
  $$('[data-h]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.h === i));
  $('#fall').innerHTML = fallOf(h, innerWidth < 700 ? 12 : 24).map((f, k) => `<span style="left:${f.x};animation:${f.a};--y:${(k * 37) % 92}"><span style="animation:${f.d}"><svg width="${f.s}" height="${f.s}" viewBox="0 0 40 40" style="animation:${f.b}">${paths(f.m)}</svg></span></span>`).join('');
}
$$('[data-h]').forEach(b => b.onclick = () => holiday(+b.dataset.h));
$('#stop').onclick = e => { const p = $('#hol').classList.toggle('paused'); e.target.setAttribute('aria-pressed', p); };
const now = HOL.findIndex(h => h === holidayOn(new Date(new Date().setHours(0, 0, 0, 0)))); holiday(now < 0 ? 4 : now);

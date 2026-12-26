'use strict';
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
// ---- נגישות
const st = window.A11Y, panel = $('#ap'), ab = $('#ab');
function apply() {
  ['contrast', 'bw', 'links', 'space', 'still'].forEach(k => root.classList.toggle(k, st.on.includes(k)));
  $$('[data-t]').forEach(b => b.setAttribute('aria-pressed', st.on.includes(b.dataset.t)));
  root.classList.toggle('big', st.z > 2); root.style.fontSize = 100 + st.z * 15 + '%'; $('#zo').textContent = 100 + st.z * 15 + '%';
  try { localStorage.setItem('nudniko-a11y', JSON.stringify(st)); } catch (e) {}
}
const show = v => { panel.hidden = !v; ab.setAttribute('aria-expanded', v); if (v) panel.querySelector('button').focus(); };
ab.onclick = () => show(panel.hidden);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { show(false); ab.focus(); } });
document.addEventListener('click', e => { if (!panel.hidden && !e.target.closest('.a11y')) show(false); });
$$('[data-t]').forEach(b => b.onclick = () => { const k = b.dataset.t; st.on = st.on.includes(k) ? st.on.filter(x => x !== k) : [...st.on.filter(x => !(['contrast', 'bw'].includes(k) && ['contrast', 'bw'].includes(x))), k]; apply(); });
$$('[data-z]').forEach(b => b.onclick = () => { st.z = Math.max(-1, Math.min(5, st.z + +b.dataset.z)); apply(); });
$('#ar').onclick = () => { st.z = 0; st.on = []; apply(); };
panel.querySelector('a').onclick = () => show(false);
apply();
})();

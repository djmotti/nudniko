// מחיל את בחירות הנגישות השמורות לפני שהעמוד מצויר
window.A11Y = { z: 0, on: [] };
try { const s = JSON.parse(localStorage.getItem('nudniko-a11y')); if (s && Array.isArray(s.on)) window.A11Y = { z: Math.max(-1, Math.min(5, +s.z || 0)), on: s.on.filter(x => ['contrast', 'bw', 'links', 'space', 'still'].includes(x)) }; } catch (e) {}
document.documentElement.classList.add(...window.A11Y.on);
document.documentElement.style.fontSize = 100 + window.A11Y.z * 15 + '%';
document.documentElement.classList.toggle('big', window.A11Y.z > 2);

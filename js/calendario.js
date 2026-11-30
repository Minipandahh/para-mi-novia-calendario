const testing = false;
if (testing)
    document.body.classList.add('testing');
const order = [1, 7, 3, 12, 5, 2, 15, 9, 4, 18, 6, 11, 8, 16, 10, 21, 14, 17, 13, 22, 19, 20, 23, 24];
const shapes = ['big', '', 'wide', '', 'tall', '', 'wide', '', 'big', '', 'wide', '', '', 'wide', '', 'tall', '', 'wide', '', '', 'wide', '', '', 'big'];
const motifs = [`<path d="M15 63Q29 35 61 35Q91 35 97 57Q98 76 75 80Q45 85 22 67Q12 62 3 47Q12 45 20 54Q20 43 30 41Q31 53 22 60" fill="#89d5ee"/><path d="M41 66Q70 80 95 62Q92 78 75 80Q51 84 41 66" fill="#d1f5ff"/><path d="M58 66Q50 88 35 88Q38 74 48 66" fill="#5ba9cc"/><circle cx="86" cy="53" r="2" fill="#164c6c"/><circle cx="91" cy="23" r="4" fill="none" stroke="#b5f1ff"/><circle cx="80" cy="13" r="2" fill="none" stroke="#b5f1ff"/>`, `<path d="M50 87C26 75 9 61 9 42C9 28 28 20 50 45C72 20 91 28 91 42C91 61 74 75 50 87" fill="#a6dbea" stroke="#e2faff" stroke-width="1.5"/><path d="M50 79V45M34 71L39 39M66 71L61 39M22 61L28 34M78 61L72 34" fill="none" stroke="#4e91ad" stroke-opacity=".6"/><circle cx="50" cy="58" r="10" fill="#f4faff"/>`, `<path d="M50 12Q55 31 61 37Q84 35 92 40Q78 56 69 61L76 86Q57 76 50 69L24 86 31 61 8 40 39 37Z" fill="#b1e5f4" stroke="#edfcff"/><circle cx="50" cy="49" r="3" fill="#71b4d1"/>`, `<g stroke="#b5e4ef" stroke-width="5" fill="none" stroke-linecap="round"><path d="M48 95Q45 65 52 40L51 14M51 62L28 44 23 20M30 47L10 35M52 49L77 35 84 12M77 35L93 26M46 80L70 69 81 51"/></g><g fill="#a3d4e0"><circle cx="51" cy="14" r="4"/><circle cx="23" cy="20" r="4"/><circle cx="84" cy="12" r="4"/></g>`, `<path d="M19 38Q19 11 50 11T81 38Q65 52 19 38" fill="#b8e7f5" opacity=".9"/><g stroke="#b8e7f5" stroke-width="2" fill="none"><path d="M28 41Q16 60 32 70T27 94M42 45Q31 60 45 74T44 98M57 45Q70 59 56 72T62 96M71 41Q86 60 72 74T77 92"/></g>`, `<g fill="#d2f5ff" opacity=".8"><path d="M50 12l6 24 24 6-24 6-6 24-6-24-24-6 24-6Z"/><path d="M80 65l3 12 12 3-12 3-3 12-3-12-12-3 12-3Z"/><circle cx="22" cy="75" r="4"/><circle cx="86" cy="22" r="3"/></g>`, `<path d="M50 80C26 62 12 49 13 34Q14 15 34 19Q45 20 50 32Q59 16 74 20Q91 23 87 42Q84 57 50 80" fill="#a7ddea" stroke="#e7faff" stroke-width="2"/><path d="M15 94Q32 76 49 94T83 94" fill="none" stroke="#c1f5ff" stroke-width="2"/>`];
const grid = document.getElementById('grid'), modal = document.getElementById('modal');
let opened = [];
const key = 'eva-ocean-2026';
try {
    opened = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(opened))
        opened = [];
}
catch { }
function available() { if (testing)
    return 24; const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santo_Domingo', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date()).map(x => [x.type, x.value])); if (+p.year > 2026)
    return 24; if (+p.year < 2026 || +p.month < 12)
    return 0; return Math.min(+p.day, 24); }
function render() { let n = available(); document.getElementById('count').textContent = n + ' de 24 disponibles'; document.getElementById('progress').style.width = n / 24 * 100 + '%'; document.getElementById('status').textContent = n === 0 ? 'Tu primer tesoro llega el 1 de diciembre.' : 'Cada número guarda una pequeña sorpresa.'; grid.replaceChildren(); order.forEach((d, i) => { const b = document.createElement('button'), locked = d > n; b.className = 'day ' + shapes[i] + (locked ? ' locked' : '') + (d === n && !testing ? ' today' : '') + (d === 24 ? ' final' : ''); b.setAttribute('aria-label', 'Día ' + d + (locked ? ', cerrado' : ', abrir tesoro')); b.innerHTML = `<span class="number">${String(d).padStart(2, '0')}</span><span class="state" aria-hidden="true">${locked ? '◇' : opened.includes(d) ? '✓' : '✧'}</span><svg class="motif" viewBox="0 0 100 100" aria-hidden="true">${motifs[d === 1 || d === 24 ? 0 : i % motifs.length]}</svg><span class="small">${locked ? 'Diciembre ' + d : opened.includes(d) ? 'Volver a leer' : 'Abrir tesoro'}</span>`; b.onclick = () => show(d); grid.appendChild(b); }); }
function show(d) { let locked = d > available(), item = days[d - 1]; document.getElementById('modalicon').textContent = locked ? '◇' : item[0]; document.getElementById('modaldate').textContent = d + ' de diciembre'; document.getElementById('modaltitle').textContent = locked ? 'Cada tesoro tiene su momento' : item[1]; document.getElementById('modalbody').textContent = locked ? 'Esta sorpresa estará disponible el ' + d + ' de diciembre, a medianoche en República Dominicana.' : item[2]; if (!locked && !testing && !opened.includes(d)) {
    opened.push(d);
    try {
        localStorage.setItem(key, JSON.stringify(opened));
    }
    catch { }
    ;
    render();
} modal.showModal(); }
modal.querySelector('.close').onclick = modal.querySelector('.done').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal)
    modal.close(); });
render();
let last = available();
setInterval(() => { let n = available(); if (n !== last) {
    last = n;
    render();
} }, 15000);

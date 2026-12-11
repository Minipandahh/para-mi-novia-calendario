// Vista previa únicamente en Live Server. Sin parámetros se respetan las fechas.
const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const preview = local ? new URLSearchParams(location.search).get('preview') : null;
const testDay = preview && /^day(?:[1-9]|1[0-9]|2[0-4])$/.test(preview) ? Number(preview.slice(3)) : null;
const testing = preview === 'open' || preview === 'locked' || testDay !== null;
if (testing) {
    document.body.classList.add('testing');
    document.querySelector('.preview').textContent = preview === 'locked'
        ? 'Modo de prueba · todos los tesoros cerrados'
        : testDay !== null ? `Modo de prueba · ${testDay} de diciembre` : 'Modo de prueba · todos los tesoros disponibles';
}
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
// Icono vectorial, nítido en cualquier pantalla.
const lockIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 10V7a5 5 0 0 1 10 0v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <rect x="4" y="10" width="16" height="12" rx="3.5" fill="currentColor"/>
    <path d="M12 15c-1.4 0-2.4 1.6 0 3.3 2.4-1.7 1.4-3.3 0-3.3Z" fill="#1b5879"/>
</svg>`;

function available() {
    if (preview === 'locked') return 0;
    if (preview === 'open') return 24;
    if (testDay !== null) return testDay;
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Santo_Domingo', year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(new Date()).map(part => [part.type, part.value]));
    if (+parts.year > 2026) return 24;
    if (+parts.year < 2026 || +parts.month < 12) return 0;
    return Math.min(+parts.day, 24);
}

function render() {
    const n = available();
    document.getElementById('count').textContent = n + ' de 24 disponibles';
    document.getElementById('progress').style.width = n / 24 * 100 + '%';
    document.getElementById('status').textContent = n === 0
        ? 'Tu primer tesoro llega el 1 de diciembre.'
        : 'Cada número guarda una pequeña sorpresa.';
    grid.replaceChildren();
    order.forEach((d, i) => {
        const b = document.createElement('button');
        const locked = d > n;
        b.type = 'button';
        b.className = 'day ' + shapes[i] + (locked ? ' locked' : '')
            + (d === n && !testing ? ' today' : '') + (d === 24 ? ' final' : '');
        b.setAttribute('aria-label', 'Día ' + d + (locked ? ', cerrado' : ', abrir tesoro'));
        b.innerHTML = `
            <span class="number">${String(d).padStart(2, '0')}</span>
            <span class="state" aria-hidden="true">${locked ? lockIcon : opened.includes(d) ? '✓' : '✧'}</span>
            <svg class="motif" viewBox="0 0 100 100" aria-hidden="true">${motifs[d === 1 || d === 24 ? 0 : i % motifs.length]}</svg>
            ${locked ? `<span class="lock-medallion">${lockIcon}</span>` : ''}
            <span class="small">${locked ? 'Abre el ' + d + ' dic.' : opened.includes(d) ? 'Volver a leer' : 'Abrir tesoro'}</span>`;
        b.onclick = () => show(d);
        grid.appendChild(b);
    });
}

// Carta del día 1: el sobre solo aparece cuando el tesoro está disponible.
const letterEnvelope = document.getElementById('letterEnvelope');
const modalBody = document.getElementById('modalbody');
letterEnvelope.addEventListener('click', () => {
    letterEnvelope.setAttribute('aria-expanded', 'true');
    letterEnvelope.hidden = true;
    modalBody.hidden = false;
    modalBody.classList.add('letter-reveal');
    modalBody.setAttribute('tabindex', '-1');
    modalBody.focus({ preventScroll: true });
});

// Día 2: revelar la canción solamente cuando esté disponible.
const musicSurprise = document.getElementById('musicSurprise');
const musicShell = document.getElementById('musicShell');
const musicCard = document.getElementById('musicCard');

musicShell.addEventListener('click', () => {
    if (musicShell.getAttribute('aria-expanded') === 'true') return;
    musicShell.setAttribute('aria-expanded', 'true');
    musicShell.classList.add('is-open');
    musicCard.hidden = false;
    musicCard.focus({ preventScroll: true });
});

function resetMusic(isMusic) {
    musicSurprise.hidden = !isMusic;
    musicCard.hidden = true;
    musicShell.classList.remove('is-open');
    musicShell.setAttribute('aria-expanded', 'false');
}

function loadMusic(item) {
    const song = item[3];
    document.getElementById('musicTitle').textContent = song.title;
    document.getElementById('musicArtist').textContent = song.artist;
    document.getElementById('musicDedication').textContent = item[2];
    document.getElementById('spotifyLink').href = song.spotify;
}

const puzzleWrap = document.getElementById('puzzleWrap');
const puzzleBoard = document.getElementById('puzzleBoard');
const puzzleReset = document.getElementById('puzzleReset');
const puzzleMessage = document.getElementById('puzzleMessage');
const puzzleTiles = [...Array(9)].map((_, i) => i);
let puzzleOrder = [];
let selectedTile = null;

function shuffledPuzzle() {
    const arr = [...puzzleTiles];
    do {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    } while (arr.every((value, index) => value === index));
    return arr;
}

function renderPuzzle() {
    puzzleBoard.replaceChildren();
    puzzleOrder.forEach((piece, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'puzzle-tile' + (selectedTile === index ? ' selected' : '');
        btn.dataset.piece = piece + 1;
        btn.style.backgroundPosition = `${(piece % 3) * 50}% ${Math.floor(piece / 3) * 50}%`;
        btn.setAttribute('aria-label', `Pieza ${piece + 1}`);
        btn.onclick = () => handlePuzzleSelect(index);
        puzzleBoard.appendChild(btn);
    });
    const solved = puzzleOrder.every((value, index) => value === index);
    puzzleMessage.hidden = !solved;
    puzzleBoard.classList.toggle('solved', solved);
    if (solved) puzzleBoard.querySelectorAll('button').forEach(b => b.disabled = true);
}

function handlePuzzleSelect(index) {
    if (puzzleOrder.every((v, i) => v === i)) return;
    if (selectedTile === null) {
        selectedTile = index;
        renderPuzzle();
        return;
    }
    if (selectedTile === index) {
        selectedTile = null;
        renderPuzzle();
        return;
    }
    [puzzleOrder[selectedTile], puzzleOrder[index]] = [puzzleOrder[index], puzzleOrder[selectedTile]];
    selectedTile = null;
    renderPuzzle();
}

function startPuzzle() {
    puzzleOrder = shuffledPuzzle();
    selectedTile = null;
    puzzleMessage.hidden = true;
    renderPuzzle();
}

puzzleReset.addEventListener('click', startPuzzle);


function show(d) {
    const locked = d > available();
    const isLetter = d === 1 && !locked;
    const isMusic = d === 2 && !locked;
    const isPuzzle = d === 3 && !locked;
    const isAnniversary = d === 4 && !locked;
    const isQuiz = d === 5 && !locked;
    const isHug = d === 6 && !locked;
    const isStars = d === 7 && !locked;
    const isKisses = d === 8 && !locked;
    const isRestaurant = d === 9 && !locked;
    const isPassport = d === 10 && !locked;
    const isFestival = (d === 11 || d === 12) && !locked;
    modal.classList.toggle('festival-modal', isFestival);
    if (!isFestival) festivalGift.hide();
    modal.classList.toggle('kisses-modal', isKisses);
    if (!isKisses) kissesEight.hide();
    modal.classList.toggle('restaurant-modal', isRestaurant);
    if (!isRestaurant) restaurantNine.hide();
    modal.classList.toggle('passport-modal', isPassport);
    if (!isPassport) passportTen.hide();
    modal.classList.toggle('stars-modal', isStars);
    if (!isStars) starsSeven.hide();
    modal.classList.toggle('hug-modal', isHug);
    if (!isHug) hugSix.hide();
    modal.classList.toggle('quiz-modal', isQuiz);
    if (!isQuiz) quizFive.hide();
    modal.classList.toggle('anniversary-modal', isAnniversary);
    if (!isAnniversary) anniversary.hide();
    puzzleWrap.hidden = !isPuzzle;
    if (isPuzzle) startPuzzle();
    modal.classList.toggle('letter-modal', isLetter);
    modal.classList.toggle('music-modal', isMusic);
    resetMusic(isMusic);
    letterEnvelope.hidden = !isLetter;
    letterEnvelope.setAttribute('aria-expanded', 'false');
    modalBody.hidden = isLetter || isMusic || isPuzzle || isAnniversary || isQuiz || isHug || isStars || isKisses || isRestaurant || isPassport || isFestival;
    modalBody.classList.remove('letter-reveal');
    modalBody.removeAttribute('tabindex');
    const icon = document.getElementById('modalicon');
    icon.classList.toggle('closed-icon', locked);
    document.getElementById('modaldate').textContent = d + ' de diciembre';
    if (locked) {
        icon.innerHTML = lockIcon;
        document.getElementById('modaltitle').textContent = 'Un tesoro por descubrir';
        document.getElementById('modalbody').textContent = 'Esta sorpresa estará disponible el ' + d + ' de diciembre, a las 12:00 a. m., hora dominicana.';
    } else {
        const item = days[d - 1];
        if (isMusic) loadMusic(item);
        if (isAnniversary) anniversary.show(item);
        if (isQuiz) quizFive.show();
        if (isHug) hugSix.show();
        if (isStars) starsSeven.show();
        if (isKisses) kissesEight.show();
        if (isRestaurant) restaurantNine.show();
        if (isPassport) passportTen.show();
        if (isFestival) festivalGift.show(d);
        icon.textContent = item[0];
        document.getElementById('modaltitle').textContent = item[1];
        document.getElementById('modalbody').textContent = item[2];
        if (!testing && !opened.includes(d)) {
            opened.push(d);
            try { localStorage.setItem(key, JSON.stringify(opened)); } catch { }
            render();
        }
    }
    modal.showModal();
    modal.scrollTop = 0;
}
modal.querySelector('.close').onclick = modal.querySelector('.done').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal)
    modal.close(); });
render();
let last = available();
setInterval(() => { let n = available(); if (n !== last) {
    last = n;
    render();
} }, 15000);

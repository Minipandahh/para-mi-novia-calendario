// Día 7 · Personaliza aquí los siete mensajes y la dedicatoria.
const starsSeven = (() => {
    const $ = id => document.getElementById(id);
    const messages = ['Tus ojos', 'Tu personalidad', 'Tu humor', 'Tus locuras', 'Cómo me tratas', 'Lo linda que eres', 'Lo buena que estás'];
    const icons = ['🐚','🪸','🪨','🌿','🪸','🐚','🪨','🌿','🐚','🪨','🪸','🐚'];
    const section = $('starsSeven'), board = $('starsBoard');
    let count = 0;
    function reset() {
        count = 0;
        $('starsCount').textContent = '0 de 7 estrellas encontradas';
        $('starsMeter').value = 0;
        $('starsFeedback').textContent = 'Busca entre las conchitas, piedras y corales.';
        $('starsList').replaceChildren();
        $('starsFinal').hidden = true;
        board.replaceChildren();
        const slots = [...messages, ...Array(5).fill(null)];
        for (let i = slots.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [slots[i], slots[j]] = [slots[j], slots[i]]; }
        slots.forEach((message, i) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'stars-tile'; b.textContent = icons[i];
            b.setAttribute('aria-label', `Explorar escondite ${i + 1}`);
            b.addEventListener('click', () => {
                if (section.hidden || b.disabled) return;
                b.disabled = true;
                if (message === null) {
                    b.textContent = '🫧'; b.classList.add('empty');
                    b.setAttribute('aria-label', 'Escondite vacío');
                    $('starsFeedback').textContent = 'Aquí no hay ninguna, sigue buscando, ma.';
                    return;
                }
                b.textContent = '★'; b.classList.add('found');
                b.setAttribute('aria-label', `Estrella: ${message}`);
                count++;
                $('starsCount').textContent = `${count} de 7 estrellas encontradas`;
                $('starsMeter').value = count;
                $('starsFeedback').textContent = '¡Encontraste una estrellita! ' + message;
                const li = document.createElement('li'); li.textContent = '★  ' + message; $('starsList').append(li);
                if (count === 7) {
                    $('starsFinal').hidden = false;
                    if (!$('starsPhoto').hasAttribute('src')) $('starsPhoto').src = './assets/dia4/principal.webp';
                    board.querySelectorAll('button').forEach(tile => tile.disabled = true);
                    $('starsWin').focus({preventScroll:true});
                }
            });
            board.append(b);
        });
    }
    $('starsReplay').addEventListener('click', () => { reset(); board.querySelector('button').focus(); });
    return {show() { section.hidden = false; reset(); }, hide() { section.hidden = true; }};
})();

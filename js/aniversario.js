// Día 4 · controla únicamente el regalo de aniversario.
const anniversary = (() => {
    const $ = id => document.getElementById(id);
    const panel = $('anniversary');
    const buttons = [...panel.querySelectorAll('[data-ann-pearl]')];
    const found = new Set();
    let content;

    function updateProgress() {
        $('annCount').textContent = `${found.size} de 2 perlas encontradas`;
        $('annProgress').style.width = `${found.size * 50}%`;
        $('annLock').textContent = found.size === 2 ? '🔓' : '🔒';
        $('annGift').disabled = found.size !== 2;
        $('annScene').classList.toggle('joined', found.size === 2);
    }

    function discover(index) {
        if (panel.hidden) return;
        found.add(index);
        const button = buttons[index];
        const memory = $(index === 0 ? 'annFirst' : 'annSecond');
        button.classList.add('found');
        button.setAttribute('aria-expanded', 'true');
        button.querySelector('small').textContent = 'Perla descubierta ♡';
        memory.hidden = false;
        updateProgress();
    }

    function reset() {
        found.clear();
        buttons.forEach(button => {
            button.classList.remove('found');
            button.setAttribute('aria-expanded', 'false');
            button.querySelector('small').textContent = 'Toca para descubrir';
        });
        $('annFirst').hidden = $('annSecond').hidden = $('annFinal').hidden = true;
        $('annGift').hidden = false;
        updateProgress();
    }

    function stopMusic() {
        $('annPlayer').replaceChildren();
        $('annPlayer').hidden = true;
        $('annMusic').setAttribute('aria-expanded', 'false');
        $('annMusic').textContent = '♫ Escuchar';
    }

    function show(item) {
        content = item[3];
        $('annSubtitle').textContent = content.subtitle;
        $('annFirstText').textContent = content.first;
        $('annSecondText').textContent = content.second;
        $('annLetter').textContent = content.letter;
        $('annEnding').textContent = content.ending;
        $('annSpotify').href = content.spotify;
        $('annPromises').replaceChildren(...content.promises.map(text => {
            const p = document.createElement('p');
            p.textContent = '♡ ' + text;
            return p;
        }));
        stopMusic();
        reset();
        panel.hidden = false;
    }

    function hide() {
        panel.hidden = true;
        stopMusic();
    }

    buttons.forEach((button, index) => button.addEventListener('click', () => discover(index)));
    $('annGift').addEventListener('click', () => {
        if (found.size !== 2 || panel.hidden) return;
        $('annGift').hidden = true;
        $('annFinal').hidden = false;
        $('annFinal').focus({preventScroll:true});
        $('annFinal').scrollIntoView({block:'nearest',behavior:'smooth'});
    });
    $('annReplay').addEventListener('click', () => {
        reset();
        $('annScene').scrollIntoView({block:'start',behavior:'smooth'});
    });
    $('annMusic').addEventListener('click', () => {
        if (!$('annPlayer').hidden) { stopMusic(); return; }
        if (!content || panel.hidden) return;
        const frame = document.createElement('iframe');
        frame.src = content.embed;
        frame.title = 'Aquel Nap ZzZz — Reproductor de Spotify';
        frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
        frame.loading = 'eager';
        $('annPlayer').replaceChildren(frame);
        $('annPlayer').hidden = false;
        $('annMusic').setAttribute('aria-expanded', 'true');
        $('annMusic').textContent = 'Ocultar música';
    });
    document.getElementById('modal').addEventListener('close', hide);
    return {show,hide};
})();

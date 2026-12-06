// Día 6: mensajes editables y abrazos ilimitados. El contador vive solo en este dispositivo.
const hugSix = (() => {
    const $ = id => document.getElementById(id);
    const section = $('hugSix'), ocean = $('hugOcean'), button = $('hugButton');
    const messages = [
        ['Cuando me extrañes', 'Aquí estaré yo abrazándote a distancia.'],
        ['Cuando tengas un mal día', 'Aquí estaré yo para ti, mi amor, siempre.'],
        ['Cuando estés feliz', 'Estaré feliz porque lo estás, TODOS FELICES.'],
        ['Cuando necesites recordar cuánto te amo', 'Vuelve a cualquier detalle que te he hecho, que lo he hecho con mucho amor.']
    ];
    const key = 'eva-hugs-2026' + (new URLSearchParams(location.search).has('preview') && ['localhost','127.0.0.1','[::1]'].includes(location.hostname) ? '-test' : '');
    let count = 0;
    try { const n = Number(localStorage.getItem(key)); if (Number.isSafeInteger(n) && n >= 0) count = n; } catch {}
    function updateCount() { $('hugCounter').textContent = `${count} ${count === 1 ? 'abrazo recibido' : 'abrazos recibidos'}`; }
    for (const [title, text] of messages) {
        const card = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = '✉  ' + title;
        const content = document.createElement('p'); content.textContent = text;
        card.append(summary, content); $('hugMessages').append(card);
    }
    button.addEventListener('click', () => {
        if (section.hidden) return;
        count++; try { localStorage.setItem(key, String(count)); } catch {}
        updateCount();
        ocean.classList.add('is-hugging');
        ocean.classList.remove('hug-pop'); void ocean.offsetWidth; ocean.classList.add('hug-pop');
        $('hugIntro').hidden = true; $('hugReceived').hidden = false; $('hugLetters').hidden = false;
        if (!$('hugPhoto').hasAttribute('src')) $('hugPhoto').src = './assets/dia4/mes1-01.webp';
        button.textContent = '🩵 Recibir otro abrazo';
    });
    function hide() { section.hidden = true; ocean.classList.remove('is-hugging','hug-pop'); }
    function show() {
        section.hidden = false; ocean.classList.remove('is-hugging','hug-pop');
        $('hugIntro').hidden = false; $('hugReceived').hidden = true; $('hugLetters').hidden = true;
        $('hugMessages').querySelectorAll('details').forEach(d => d.open = false);
        button.textContent = '🩵 Recibir mi abrazo'; updateCount();
    }
    return {show, hide};
})();

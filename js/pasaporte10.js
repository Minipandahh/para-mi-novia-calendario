
// Día 10 · Tú y yo por el mundo
const passportTen = (() => {
    const root = document.getElementById('passportTen');
    const content = {
        title: 'Tú y yo por el mundo',
        passenger: 'Evangely',
        companion: 'Alvis',
        welcome: `Mi amor, como sabes me encantaría conocer muchísimos lugares contigo.

Así que hoy te preparé nuestro propio pasaporte para viajar juntitos por el mundo.`,
        destinations: [
            { flag: '🇧🇷', country: 'Brasil', place: 'Río de Janeiro', message: 'Cómo me gustaría venir aquí y ver F1, mi sueño.' },
            { flag: '🇫🇷', country: 'Francia', place: 'París', message: 'Una fotito de nosotros frente a la Torre Eiffel. Wao, qué lindo eso.' },
            { flag: '🇮🇹', country: 'Italia', place: 'Roma', message: 'Comer pizza y pasta juntitos hasta que estemos full. HAHHSHS.' },
            { flag: '🇲🇻', country: 'Maldivas', place: 'Islas Maldivas', message: 'Con lo mucho que te gusta el mar, imagínate nosotros disfrutando de esas playas y viendo ballenitas.' },
            { flag: '🇩🇴', country: 'República Dominicana', place: 'Nuestro país', message: 'Nos falta andar en nuestro país 😞' }
        ],
        ending: `Mi amor, cuánto me gustaría vivir todas estas aventuras contigo.

Espero que algún día este pasaporte virtual se convierta en uno real, lleno de sellos y recuerdos bonitos.

Te amo muchísimo, mi princesa.

BESOOOOOOOS. 🩵`
    };

    const key = 'eva-pasaporte-2026';
    const state = { visited: new Set() };

    const el = {
        title: document.getElementById('passportTitle'),
        passenger: document.getElementById('passportPassenger'),
        companion: document.getElementById('passportCompanion'),
        welcome: document.getElementById('passportWelcome'),
        counter: document.getElementById('passportCounter'),
        meter: document.getElementById('passportMeter'),
        grid: document.getElementById('passportGrid'),
        final: document.getElementById('passportFinal'),
        ending: document.getElementById('passportEnding'),
        reset: document.getElementById('passportReset')
    };

    function loadState() {
        try {
            const raw = JSON.parse(localStorage.getItem(key) || '[]');
            state.visited = new Set(Array.isArray(raw) ? raw : []);
        } catch {
            state.visited = new Set();
        }
    }

    function saveState() {
        try { localStorage.setItem(key, JSON.stringify([...state.visited])); } catch {}
    }

    function updateProgress() {
        const count = state.visited.size;
        el.counter.textContent = `${count} de ${content.destinations.length} sellos conseguidos`;
        el.meter.value = count;
        el.final.hidden = count !== content.destinations.length;
    }

    function stampDestination(index) {
        state.visited.add(index);
        saveState();
        renderCards();
        updateProgress();
    }

    function renderCards() {
        el.grid.replaceChildren();
        content.destinations.forEach((item, index) => {
            const done = state.visited.has(index);
            const article = document.createElement('article');
            article.className = 'passport-card' + (done ? ' done' : '');
            article.innerHTML = `
                <div class="passport-head">
                    <div>
                        <div class="passport-flag">${item.flag}</div>
                        <h4 class="passport-country">${item.country}</h4>
                        <p class="passport-place">${item.place}</p>
                    </div>
                    <span class="passport-badge">${done ? 'Sello conseguido ✈️' : 'Destino ' + (index + 1)}</span>
                </div>
                <p class="passport-message">${item.message}</p>
                <button class="passport-stamp" type="button" ${done ? 'disabled' : ''}>${done ? 'Ya viajamos aquí 🩵' : 'Sellar destino'}</button>
            `;
            article.querySelector('button').addEventListener('click', () => stampDestination(index));
            el.grid.append(article);
        });
    }

    function resetJourney() {
        state.visited.clear();
        saveState();
        renderCards();
        updateProgress();
    }

    el.reset.addEventListener('click', resetJourney);

    return {
        show() {
            root.hidden = false;
            el.title.textContent = content.title;
            el.passenger.textContent = content.passenger;
            el.companion.textContent = content.companion;
            el.welcome.textContent = content.welcome;
            el.ending.textContent = content.ending;
            el.meter.max = content.destinations.length;
            loadState();
            renderCards();
            updateProgress();
        },
        hide() {
            root.hidden = true;
        }
    };
})();

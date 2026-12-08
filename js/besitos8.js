// Día 8 · Edita aquí los mensajes personalizados.
const kissesEight = (() => {
    const content = {
    "intro": "Mi amor, te hice una maquinita de besitos para que puedas recibir todos los que quieras.\n\nAunque claro prefiero dártelos en persona",
    "pairs": [
        [
            "Besito en la frente",
            "Un besito en tu frente porque me encanta cuidarte y consentirte."
        ],
        [
            "Besito en la nariz",
            "Ay, mi amor, esa naricita tan linda que tienes. MUAAAA."
        ],
        [
            "Besito en el cachete",
            "Porque eres demasiado linda mi amor."
        ],
        [
            "Besito en los labios",
            "Waos, cómo me encantan tus besos, quiero masss"
        ],
        [
            "Besito sorpresa",
            "CIERRA TUS OJITOS. MUAAAAAAAAAAAAAAAA. HAHAHAHA."
        ],
        [
            "Besito de buenas noches",
            "Un besito antes de dormir, mi amor. Que Dios te cuide y tengas unos sueños muy bonitos."
        ],
        [
            "Besito de buenos días",
            "Buenos días, mi princesa hermosa."
        ],
        [
            "Besito infinito",
            "OMG, esta máquina nunca se queda sin besitos. Puedes recibir todos los que quieras, mi amor."
        ]
    ],
    "ending": "Waos cuántos besitos llevas ya?\n\nEspero algún día poder darte todos esos besitos en persona, mi amor.\n\nTe amo muchísimo mi princesa.\n\n\nBESOOOOS"
};
    const $ = id => document.getElementById(id);
    const section = $('kissesEight');
    const storageKey = 'eva-kisses-2026';
    let count = 0, audio = null, initialized = false;
    function initCount() {
        if (initialized) return;
        initialized = true;
        if (!testing) { try { const n = Number(localStorage.getItem(storageKey)); if (Number.isSafeInteger(n) && n >= 0) count = n; } catch {} }
    }
    $('kissIntro').textContent = content.intro;
    $('kissEnding').textContent = content.ending;
    function paint() {
        $('kissCount').textContent = `Besitos recibidos: ${count}`;
        $('kissProgress').textContent = `${Math.min(8,count)} de 8 besitos descubiertos`;
        $('kissMeter').value = Math.min(8,count);
        $('kissButton').textContent = count ? 'Dame otro besito ♡' : 'Recibir mi besito ♡';
        $('kissCard').hidden = count === 0;
        $('kissFinal').hidden = count < 8;
        if (count) {
            const [title,message] = content.pairs[(count-1)%8];
            $('kissTitle').textContent = title;
            $('kissMessage').textContent = message;
        }
        if (count >= 8 && !$('kissPhoto').hasAttribute('src')) $('kissPhoto').src = './assets/dia4/principal.webp';
    }
    // Pequeño sonido de cápsula, generado localmente. No se reproduce sin permiso.
    async function pop() {
        if (!$('kissSound').checked) return;
        try {
            const Audio = window.AudioContext || window.webkitAudioContext;
            if (!Audio) return;
            audio ||= new Audio();
            await audio.resume();
            if (section.hidden || !document.getElementById('modal').open) return;
            const t = audio.currentTime, osc = audio.createOscillator(), gain = audio.createGain();
            osc.type = 'sine'; osc.frequency.setValueAtTime(760,t); osc.frequency.exponentialRampToValueAtTime(210,t+.13);
            gain.gain.setValueAtTime(.001,t); gain.gain.exponentialRampToValueAtTime(.12,t+.018); gain.gain.exponentialRampToValueAtTime(.001,t+.18);
            osc.connect(gain); gain.connect(audio.destination); osc.start(t); osc.stop(t+.19);
        } catch {}
    }
    $('kissButton').addEventListener('click', () => {
        if (section.hidden) return;
        count = count >= Number.MAX_SAFE_INTEGER ? 8 : count+1;
        // Las pruebas no modifican el contador real.
        if (!testing) { try { localStorage.setItem(storageKey,String(count)); } catch {} }
        paint();
        const machine = $('kissMachine');
        machine.classList.remove('dispensing'); void machine.offsetWidth; machine.classList.add('dispensing');
        pop();
    });
    return {show() { initCount(); section.hidden = false; $('kissMachine').classList.remove('dispensing'); paint(); }, hide() { section.hidden = true; $('kissMachine').classList.remove('dispensing'); }};
})();

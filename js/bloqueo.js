// Permite editar el calendario en Live Server sin pasar por la entrada.
(() => {
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const apertura = Date.parse('2026-12-01T00:00:00-04:00');
    if (!local && Date.now() < apertura) location.replace('./index.html');
})();

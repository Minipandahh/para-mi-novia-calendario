// Carga las ilustraciones locales y conserva sus animaciones CSS.
async function cargarIlustracion(contenedor) {
    const ruta = contenedor.dataset.svg;
    try {
        const respuesta = await fetch(ruta);
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        const texto = await respuesta.text();
        const documento = new DOMParser().parseFromString(texto, 'image/svg+xml');
        const svg = documento.documentElement;
        if (svg.localName !== 'svg') throw new Error('SVG inválido');
        contenedor.replaceWith(document.importNode(svg, true));
    } catch (error) {
        // Alternativa cuando se abre el HTML sin servidor local.
        const imagen = document.createElement('img');
        imagen.src = ruta;
        imagen.className = contenedor.className;
        imagen.alt = '';
        imagen.setAttribute('aria-hidden', 'true');
        contenedor.replaceWith(imagen);
    }
}

document.querySelectorAll('[data-svg]').forEach(cargarIlustracion);

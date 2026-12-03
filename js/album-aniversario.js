// Día 4 · Álbum de recuerdos. Las fotografías mantienen su orientación original.
(() => {
    const photos = [
    {
        "src": "./assets/dia4/mes1-01.webp",
        "caption": "Nuestros abrazos"
    },
    {
        "src": "./assets/dia4/mes1-02.webp",
        "caption": "Nuestras ocurrencias"
    },
    {
        "src": "./assets/dia4/mes1-03.webp",
        "caption": "Los pequeños momentos"
    },
    {
        "src": "./assets/dia4/mes2-01.webp",
        "caption": "Nuestras locuras"
    },
    {
        "src": "./assets/dia4/mes2-02.webp",
        "caption": "Nuestras aventuras"
    },
    {
        "src": "./assets/dia4/mes2-03.webp",
        "caption": "Un recuerdo junto al mar"
    },
    {
        "src": "./assets/dia4/principal.webp",
        "caption": "Mi lugar favorito"
    }
];
    const groups = {first: photos.slice(0, 3), second: photos.slice(3, 6), final: [photos[6], ...photos.slice(0, 6)]};
    const albums = [];
    document.querySelectorAll('[data-ann-album]').forEach(container => {
        const items = groups[container.dataset.annAlbum];
        let current = 0;
        const figure = document.createElement('figure');
        figure.className = 'ann-photo';
        const img = document.createElement('img');
        img.loading = 'lazy';
        img.decoding = 'async';
        const caption = document.createElement('figcaption');
        figure.append(img, caption);
        const controls = document.createElement('div');
        controls.className = 'ann-photo-controls';
        const prev = document.createElement('button');
        prev.type = 'button'; prev.textContent = '‹'; prev.setAttribute('aria-label', 'Foto anterior');
        const next = document.createElement('button');
        next.type = 'button'; next.textContent = '›'; next.setAttribute('aria-label', 'Foto siguiente');
        const count = document.createElement('span'); count.setAttribute('aria-live','polite');
        controls.append(prev, count, next);
        const dots = document.createElement('div'); dots.className = 'ann-photo-dots';
        const dotButtons = items.map((_,i) => {
            const b = document.createElement('button'); b.type='button'; b.setAttribute('aria-label', `Ver foto ${i+1}`);
            b.addEventListener('click', () => select(i)); dots.append(b); return b;
        });
        function select(index) {
            current = (index + items.length) % items.length;
            const item = items[current];
            img.src = item.src; img.alt = item.caption; caption.textContent = item.caption + ' ♡';
            count.textContent = `${current+1} / ${items.length}`;
            dotButtons.forEach((b,i) => b.setAttribute('aria-pressed', String(i===current)));
            figure.classList.remove('photo-reveal'); void figure.offsetWidth; figure.classList.add('photo-reveal');
        }
        prev.addEventListener('click', () => select(current-1)); next.addEventListener('click', () => select(current+1));
        container.addEventListener('keydown', e => {
            if (e.key==='ArrowLeft' || e.key==='ArrowRight') {e.preventDefault(); select(current+(e.key==='ArrowRight'?1:-1));}
        });
        let startX=0, startY=0;
        figure.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX; startY=e.changedTouches[0].clientY;},{passive:true});
        figure.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5)select(current+(dx<0?1:-1));},{passive:true});
        container.append(figure,controls,dots);
        albums.push(() => select(0)); select(0);
    });
    document.getElementById('annReplay').addEventListener('click',()=>albums.forEach(reset=>reset()));
    document.getElementById('modal').addEventListener('close',()=>albums.forEach(reset=>reset()));
})();

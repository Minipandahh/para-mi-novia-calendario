// Días 11 y 12 · textos personalizados.
const festivalGift = (() => {
    const content = {
    "11": {
        "title": "¡Nos vamos al Festival Presidente, mi amor!",
        "intro": "Mi amor, hoy tengo un regalito muy especial para ti.",
        "message": "Mi amor qué ilusión me hace poder disfrutar del Festival Presidente contigo vernos nuestros artistas favoritos juntos\n\nEspero que cantemos muchísimo, bailemos y disfrutemos como nunca.\n\nTe amo muchísimo mi princesa.",
        "label": "PRIMER DÍA"
    },
    "12": {
        "title": "¡La fiesta continúa, mi amor!",
        "intro": "ja un dia? pues no son dos hoy toca el ousiiiii",
        "message": "Waos otro dia junto e'\n\nEspero que disfrutemos muchísimo y que guardemos estos días como un recuerdo muy bonito de nosotros.\n\nTe amo demasiado mi amor.",
        "label": "SEGUNDO DÍA"
    }
};

    const $ = id => document.getElementById(id);
    const root = $('festivalGift');
    const modal = $('modal');
    let day = null, timer = null;
    function reset() {
        clearTimeout(timer); timer = null;
        root.classList.remove('festival-unwrapping');
        $('festivalUnopened').hidden = false;
        $('festivalReveal').hidden = true;
        $('festivalOpen').disabled = false;
        $('festivalConfetti').replaceChildren();
    }
    function show(d) {
        day = d; reset(); root.hidden = false; root.dataset.day = d;
        modal.dataset.festivalDay = d;
        const c = content[d];
        $('festivalKicker').textContent = `${d} DE DICIEMBRE · ${c.label}`;
        $('festivalIntro').textContent = c.intro;
        $('festivalTicketKicker').textContent = c.label + ' · INVITACIÓN ESPECIAL';
        $('festivalNumber').textContent = d;
        $('festivalFullDate').textContent = `${d} de diciembre de 2026`;
        $('festivalExperience').textContent = d === 11 ? 'Primera noche' : 'Segunda noche';
        $('festivalDedication').textContent = c.message;
    }
    function hide() { reset(); root.hidden = true; day = null; delete modal.dataset.festivalDay; }
    function reveal() {
        if (root.hidden || day === null || !modal.open || $('festivalOpen').disabled) return;
        $('festivalOpen').disabled = true;
        root.classList.add('festival-unwrapping');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        timer = setTimeout(() => {
            if (root.hidden || !modal.open) return;
            $('festivalUnopened').hidden = true; $('festivalReveal').hidden = false;
            if (!reduced) {
                for (let i=0;i<24;i++) {
                    const part = document.createElement('i');
                    part.style.setProperty('--x', (i*47%100)+'%');
                    part.style.setProperty('--c', ['#e3cc88','#b7f2a0','#e6f6d2'][i%3]);
                    part.style.setProperty('--d', (i%6)*.06+'s');
                    part.style.setProperty('--dx', (i%2 ? 28 : -28)+'px');
                    $('festivalConfetti').append(part);
                }
            }
            $('festivalName').focus({preventScroll:true});
            modal.scrollTop = 0;
        }, reduced ? 0 : 560);
    }
    // PNG autónomo, simbólico, sin QR ni código de acceso.
    function saveTicket() {
        if (!day || $('festivalReveal').hidden) return;
        const c = document.createElement('canvas'); c.width = 900; c.height = 1280;
        const ctx = c.getContext('2d'); if (!ctx) return;
        ctx.fillStyle = '#f4f4e5'; ctx.fillRect(0,0,900,1280);
        const grad = ctx.createLinearGradient(0,0,0,590);
        grad.addColorStop(0,day===11?'#28704a':'#365a27'); grad.addColorStop(1,'#091d16');
        ctx.fillStyle=grad;ctx.fillRect(0,0,900,610);
        ctx.globalAlpha=.12;ctx.fillStyle='#ceffad';
        for(const x of [80,280,620,820]){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x-210,610);ctx.lineTo(x+210,610);ctx.fill();}
        ctx.globalAlpha=1;
        function text(t,x,y,size,color,weight='400',align='center',font='sans-serif') {ctx.fillStyle=color;ctx.textAlign=align;ctx.font=`${weight} ${size}px ${font}`;ctx.fillText(t,x,y);}
        text(content[day].label+' · INVITACIÓN ESPECIAL',450,80,25,'#e4d6a5','700');
        text('FESTIVAL',450,197,95,'#faffeb','800');text('PRESIDENTE',450,299,95,'#faffeb','800');
        text(String(day),450,468,155,'#e3cc88','800');text('DICIEMBRE 2026',450,520,29,'#dcefc9','700');
        text('TÚ Y YO ♡',450,572,30,'#f8ffe9','700');
        text('INVITADA ESPECIAL',70,699,24,'#52714f','700','left');text('Evangely',70,786,68,'#163f2b','700','left','Georgia');
        ctx.strokeStyle='#c9d2ba';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(70,824);ctx.lineTo(830,824);ctx.stroke();
        for (const [label,val,x,y] of [['ACOMPAÑANTE','Alvis',70,882],['ZONA','Terreno',490,882],['FECHA',`${day}/12/2026`,70,1000],['EXPERIENCIA',day===11?'Primera noche':'Segunda noche',490,1000]]) {text(label,x,y,23,'#52714f','700','left');text(val,x,y+46,33,'#163f2b','600','left');}
        text('Invita tu novio ♡',450,1150,40,'#255c3a','400','center','Georgia');
        text('Entrada conmemorativa · No válida para acceso',450,1220,25,'#52634b');
        c.toBlob(blob => {if(!blob)return; const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`Evangely-Festival-Presidente-${day}-diciembre.png`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);},'image/png');
    }
    $('festivalOpen').addEventListener('click', reveal);
    $('festivalReplay').addEventListener('click', () => {reset(); modal.scrollTop=0; $('festivalOpen').focus({preventScroll:true});});
    $('festivalSave').addEventListener('click',saveTicket);
    modal.addEventListener('close', hide);
    return {show,hide};
})();

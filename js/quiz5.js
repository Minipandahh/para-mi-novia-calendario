// Día 5 · Cambia aquí las preguntas, respuestas y opciones incorrectas.
const quizFive = (() => {
    const questions = [
        {q:'¿Cuál fue el primer lugar al que salimos juntos?', a:'Malecón', wrong:['Al cine','A la playa','A un restaurante'], photo:'mes1-03.webp'},
        {q:'¿En qué fecha comenzamos a ser novios?', a:'04/10/2026', wrong:['02/10/2026','08/10/2026','04/11/2026']},
        {q:'¿Cuál es mi comida favorita?', a:'Alitas picantes', wrong:['Pizza','Hamburguesa','Pasta']},
        {q:'¿Qué apodo me gusta decirte?', a:'Ma', wrong:['Bebé','Gordita','Chiquita']},
        {q:'¿Cuál es mi color favorito?', a:'Azul', wrong:['Negro','Rojo','Verde']},
        {q:'¿Qué fue lo primero que me enamoró de ti?', a:'Las igualdades de nuestras vidas', wrong:['Tu sonrisa','Tus ojos','Tu sentido del humor']},
        {q:'¿Cuál es mi piloto favorito de F1?', a:'Lewis Hamilton', wrong:['Charles Leclerc','Max Verstappen','Fernando Alonso']},
        {q:'¿Qué es lo que más me gusta hacer contigo?', a:'Comer', wrong:['Ver películas','Ir de compras','Jugar videojuegos'], photo:'mes2-02.webp'},
        {q:'¿Qué lugar me gustaría visitar contigo?', a:'Brasil', wrong:['Italia','Japón','México']},
        {q:'¿Cuál es nuestro sueño juntos?', a:'Casarnos', wrong:['Viajar por todo el mundo','Tener una casa en la playa','Abrir un negocio juntos']}
    ];
    const ending = 'Waos, cuantas acertaste? Espero que no hayas fallado ni una e’ JUM.\n\nTe amo.';
    const right = ['¡SÍÍÍ, mi amor! 🩵','OMG, ¡correcto!','¡Tú sí me conoces, ma!','¡Esooo! 🐋'];
    const miss = ['JUMMM, esa no era 😂','HAHHAHA, casi, mi amor.','Ups, la ballenita se confundió.','Waos, otra oportunidad para conocerme.'];
    const $ = id => document.getElementById(id);
    const panel = $('quizFive');
    let step = 0, score = 0, answered = false, options = [];
    function shuffle(list) {
        for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
        return list;
    }
    function progress(n) {
        $('quizOcean').style.setProperty('--swim', `${n*10}%`);
        $('quizMeter').value=n;
        $('quizProgress').textContent=`${n} de 10 respondidas`;
    }
    function clearPhoto(){ $('quizMemory').hidden=true; $('quizMemoryImg').removeAttribute('src'); }
    function renderQuestion(focus=false){
        answered=false;
        const item=questions[step];
        $('quizNumber').textContent=`PREGUNTA ${String(step+1).padStart(2,'0')} / 10`;
        $('quizQuestion').textContent=item.q;
        $('quizScore').textContent=`${score} aciertos`;
        $('quizFeedback').textContent='';
        $('quizFeedback').className='quiz-feedback';
        $('quizNext').hidden=true;
        clearPhoto();
        options=shuffle([item.a,...item.wrong]);
        $('quizAnswers').replaceChildren(...options.map((text,i)=>{
            const b=document.createElement('button'); b.type='button'; b.className='quiz-option';
            const letter=document.createElement('span'); letter.className='quiz-letter'; letter.textContent='ABCD'[i];
            const label=document.createElement('span'); label.textContent=text;
            b.append(letter,label); b.addEventListener('click',()=>answer(i)); return b;
        }));
        if(focus) $('quizQuestion').focus({preventScroll:true});
    }
    function answer(i){
        if(answered || panel.hidden) return;
        answered=true;
        const item=questions[step], ok=options[i]===item.a;
        if(ok) score++;
        $('quizAnswers').querySelectorAll('button').forEach((b,j)=>{
            b.disabled=true;
            if(options[j]===item.a) b.classList.add('correct');
            if(j===i && !ok) b.classList.add('incorrect');
        });
        $('quizFeedback').classList.add(ok?'yes':'no');
        $('quizFeedback').textContent=ok?right[step%right.length]:`${miss[step%miss.length]} La respuesta es: ${item.a}.`;
        $('quizScore').textContent=`${score} aciertos`;
        progress(step+1);
        $('quizOcean').classList.remove('quiz-pop');
        if(ok) {void $('quizOcean').offsetWidth; $('quizOcean').classList.add('quiz-pop');}
        if(item.photo){
            $('quizMemoryImg').src=`./assets/dia4/${item.photo}`;
            $('quizMemory').hidden=false;
        }
        $('quizNext').textContent=step===9?'Llegar al tesoro ✧':'Siguiente pregunta →';
        $('quizNext').hidden=false;
    }
    function finish(){
        $('quizPlay').hidden=true; clearPhoto();
        $('quizResult').hidden=false; $('quizResultScore').textContent=`${score} / 10`;
        $('quizResultTitle').textContent=score===10?'¡10 de 10, MAAAA!':score>=7?'¡Waos, mi amor!':'¡Llegaste al tesoro, ma!';
        $('quizResultTitle').focus({preventScroll:true});
        $('quizResult').scrollIntoView({block:'nearest',behavior:'smooth'});
    }
    function show(){
        panel.hidden=false; step=0; score=0; answered=false;
        $('quizPlay').hidden=true; $('quizIntro').hidden=false; $('quizResult').hidden=true;
        $('quizGift').hidden=true; $('quizOpen').hidden=false; $('quizGiftImg').removeAttribute('src');
        $('quizOcean').classList.remove('quiz-pop'); clearPhoto(); progress(0); $('quizScore').textContent='0 aciertos';
        $('quizEnding').textContent=ending;
    }
    function hide(){panel.hidden=true; clearPhoto(); $('quizGiftImg').removeAttribute('src');}
    $('quizStart').addEventListener('click',()=>{ $('quizIntro').hidden=true; $('quizPlay').hidden=false; renderQuestion(true); });
    $('quizNext').addEventListener('click',()=>{ if(!answered) return; if(step===9) finish(); else {step++; renderQuestion(true);} });
    $('quizOpen').addEventListener('click',()=>{ $('quizOpen').hidden=true; $('quizGiftImg').src='./assets/dia4/principal.webp'; $('quizGift').hidden=false; $('quizGift').focus({preventScroll:true}); $('quizGift').scrollIntoView({block:'nearest',behavior:'smooth'}); });
    $('quizReplay').addEventListener('click',()=>{ show(); $('quizStart').focus({preventScroll:true}); });
    document.getElementById('modal').addEventListener('close',hide);
    return {show,hide};
})();

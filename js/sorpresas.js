const days = [
    ["✉", "Una carta para mi novia", "Para mi querida novia: 🩵\n\nHoy comienza diciembre, uno de los meses más bonitos del año y quería que lo comenzaras con algo especial. Creé este pequeño océano-calendario para ti, inspirado en las cosas que tanto te gustan.\n\nDentro de este océano encontrarás 24 pequeños tesoros, cada uno preparado con mucho cariño y con la intención de regalarte una sonrisa.\n\nGracias mi vida por estar conmigo, te amo mucho, eres lo mejor que me ha pasado en mi vida, no sabes lo emocionado que estoy haciendo esta carta, mientras tu estas trabajando, no te lo esperas esto que estoy haciendo HAHHAHAHA.\n\nDeseo que pasemos este diciembre juntos y que sea un mes lleno de bendiciones y que nos podamos juntar en navidad y tal, ya que estaremos en la misma zona, omg visitarte después de cena que ilusión o estar contigo el 31, esperar año nuevo juntos? Omg que divertido seria eso.\n\nYa estamos en navidad mi amor, este mes es muy bonito espero que lo disfrutemos como nunca y que tengamos una feliz navidad.\n\nGracias por estar conmigo este mes, te amo mucho mi vida.\n\nEspero que disfrutes cada sorpresa tanto como yo disfruto preparándolas para ti.\n\nBienvenida a tu pequeño océano de luz.\n\nFeliz inicio de diciembre, mi amor.\n\nCon mucho cariño,\nAlvis. 🩵🎄"],
    ["♫", "Una melodía para ti", "Hoy quiero regalarte una canción que me hace pensar en ti. Espero que la disfrutes, mi vida.", {"title": "OTRO MOMENTO", "artist": "Clarent", "spotify": "https://open.spotify.com/track/6Xpf9YdLw4WJmUu4Vpmche"}],
    ['🧩', 'Nuestro rompecabezas', 'Hoy quise dejarte un recuerdo de nosotros convertido en un pequeño rompecabezas. Arma la foto y al completarla verás un mensajito especial, mi amor.'],
    [
        "♡",
        "Felices 2 meses, mi amor",
        "Eres la mejor del mundo, te amo demasiado, mi amor.",
        {
            "title": "Felices 2 meses, mi amor",
            "subtitle": "Eres la mejor del mundo, te amo demasiado, mi amor.",
            "first": "OMG, cómo recordar el primer día que hablamos. ¡Qué nervios de lo que iba a pasar! Y cada vez me fui enamorando más de ti, con cada llamada, cada mensaje.\n\nWaos, cómo recordar la primera vez que te vi, mi amor. ¡Qué nervios! Tipo: ¿qué voy a hacer? Waos, cómo conectamos, la salida, todo. O el mismo día que te iba a pedir que fuéramos novios, con todas las aventuras que tuvimos. HAHHASDHDHSAD.\n\nAy, el primer mes... Cómo recordar cuando tenía la cajita de fósforos (el carrito). Duré esa semana viajando a diario a visitarte en él, y después volvía y tal. Waos, increíble. Ese mes fue muy bonito, me encantó.",
            "second": "Waos, este mes fue una montaña rusa de emociones, momentos de felicidad y de tristeza. Hubo problemas y tal, pero también hubo momentos de felicidad. Waos, nuestros cumpleaños, los dos en el mismo mes. Amo.\n\nNuestra salida de mi cumpleaños... Teníamos tiempo que no salíamos, waos. (Por si no sabes, lo estoy escribiendo el martes 24).\n\nMi amor, tú significas mucho para mí. Te amo mucho, princesa míaa.\nEres la mejor del mundo.\nMe encanta cómo me tratas, cómo eres.\nEres hermosa.\nMe encantan tus ojos, todo.\nTe amo, mi amor.",
            "letter": "Hola, mi amor:\n\nTe escribo esta carta para decirte lo mucho que te amo, princesa mía. Gracias por estar conmigo, 2 meses y contando. Quiero que dejemos de contar meses y que sean años. ¡Cuánto quiero que llegue ese momento! Tipo: ¡YA CUMPLIMOS UN AÑO! Que llegue ya, waos, qué lindo.\n\nGracias, mi amor, por un mes más nosotros juntos. Te amo mucho, mi vida. Disfrutemos nuestro día, mi amor. Quizás ese día estemos cada uno en su casa, pero mi deseo es estar contigo ahora mismo, para poder decírtelo en persona, mi amor.\n\nAy, mi amor, estamos en Navidad. ¡NUESTRA PRIMERA NAVIDAD JUNTOS! OMGGGGGGG, qué ilusión me hace todo esto, mi amor. ¡DIOSSS, GRACIAS!\n\nMe despido, mi amor.\n\nTe amo.\nAlvis.",
            "promises": [
                "Te prometo estar muchos años contigo, mi amor.",
                "Te prometo protegerte toda mi vida.",
                "Te prometo amarte cada día más."
            ],
            "ending": "Te amo muchísimo, mi vida. BESOOOOOOOOOOS 🩵🐋",
            "spotify": "https://open.spotify.com/track/5bQLsyTrUaMQRfr6whwGe5",
            "embed": "https://open.spotify.com/embed/track/5bQLsyTrUaMQRfr6whwGe5?utm_source=generator"
        }
    ],
    ['❋', 'Un deseo de salud', 'Deseo que te sientas mejor, que puedas comer con tranquilidad y que tu cuerpo encuentre el descanso que necesita. Cuídate mucho.'],
    ['♫', 'Tu propia banda sonora', 'Elige una canción que te haga sentir feliz. Hoy la sorpresa es regalarte tres minutos para escucharla sin pensar en nada más.'],
    ['☀', 'Un rayito de sol', 'Que hoy encuentres luz incluso en los días nublados. Tu bienestar merece un lugar importante, siempre.'],
    ['♡', 'Gracias', 'Gracias por los momentos bonitos que hemos compartido, por las conversaciones y por el cariño. Son recuerdos que valoro sinceramente.'],
    ['✿', 'Una flor para ti', 'No necesitas una ocasión especial para merecer flores. Hoy esta pequeña flor es un deseo de alegría para tu día.'],
    ['☾', 'Una noche tranquila', 'Que esta noche puedas descansar con el corazón tranquilo. Que mañana tengas nuevas fuerzas y razones para sonreír.'],
    ['✦', 'Un cumplido', 'Tu valor no depende de lo que puedas hacer por nadie. Eres importante por quien eres, con tus sueños, tus sentimientos y tu propia historia.'],
    ['☕', 'Un plan bonito', 'Una bebida que te guste, una buena película, una manta y un rato sin prisas. Un pequeño plan para disfrutar a tu ritmo.'],
    ['❄', 'Pequeñas luces', 'Que las pequeñas luces de cada día te recuerden que siempre hay espacio para nuevas alegrías y momentos inesperadamente hermosos.'],
    ['♡', 'Lo que estoy aprendiendo', 'Querer también significa escuchar, respetar la libertad del otro y aprender a cuidar mejor. Es una lección que quiero llevar conmigo.'],
    ['✧', 'Tres cosas bonitas', 'Piensa en algo que te hizo sonreír, algo por lo que estás agradecida y algo que te gustaría disfrutar mañana. Hoy esas tres cosas son tu pequeño tesoro.'],
    ['♫', 'Un baile sin público', 'Pon una canción alegre y, si te apetece, baila un poquito. No necesitas que nadie te vea para disfrutar de tu alegría.'],
    ['☀', 'Tus sueños', 'Deseo que tengas la fuerza y la libertad de perseguir tus sueños, a tu ritmo y de la manera que tú elijas.'],
    ['❋', 'Un recordatorio', 'No tienes que tenerlo todo resuelto. Está bien descansar, cambiar de opinión y elegir lo que te haga bien.'],
    ['♡', 'Un recuerdo bonito', 'Me quedo agradecido por las veces que compartimos risas y por los momentos sencillos que se volvieron especiales.'],
    ['✦', 'Un deseo para mañana', 'Que mañana tengas una buena noticia, una comida que disfrutes y al menos una sonrisa que salga del corazón.'],
    ['☾', 'Paz', 'Que encuentres tiempo para ti, para tu fe, tus personas queridas y todo lo que te ayude a sentir paz.'],
    ['❄', 'Casi Navidad', 'Ya falta poquito para Navidad. Deseo que estos días estén llenos de momentos cálidos, buena compañía y tranquilidad.'],
    ['✧', 'Una víspera especial', 'Antes de que llegue Navidad, quiero dejarte un deseo sencillo: que nunca te falten salud, cariño, paz y motivos para creer en cosas bonitas.'],
    ['★', 'Feliz Navidad, Eva', 'Hoy mi deseo más especial es que estés bien y que seas feliz. Gracias por ser parte de tantos recuerdos que guardo con cariño.\n\nQue Dios bendiga tu vida, cuide tus pasos y te regale una Navidad llena de paz.\n\nCon mucho cariño.']
];

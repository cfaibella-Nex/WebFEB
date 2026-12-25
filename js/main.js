/* main.js — Flamenco & Events Barcelona */

/* ── Translations ──────────────────────────────────────── */
const i18n = {
  es: {
    'nav.tablao':   'Tablao',
    'nav.talleres': 'Talleres',
    'nav.clases':   'Clases',
    'nav.galeria':  'Galería',
    'nav.about':    'Quiénes somos',
    'nav.contacto': 'Contacto',
    'nav.inicio':   'Inicio',
    'nav.eventos':  'Eventos',
    'nav.cta':      'Reservar',
    'eventos.eyebrow':     'Próximos eventos',
    'eventos.title':       'Eventos',
    'eventos.subtitle':    'Noches únicas de flamenco',
    'eventos.featured_label': 'Noche única',
    'eventos.julio':       'JUL',
    'eventos.tablao_title':'Tablao Flamenco',
    'eventos.tablao_desc': 'Una hora de flamenco puro con cinco artistas de primer nivel. Baile, cante y guitarra a un palmo del público en nuestro tablao íntimo de la zona alta de Barcelona.',
    'eventos.pendiente':   'Pendiente confirmar',
    'eventos.hora_label':  'Hora',
    'eventos.lugar_label': 'Lugar',
    'eventos.duracion_label':'Duración',
    'eventos.artistas_label':'En escena',
    'eventos.artistas_title':'Los artistas',
    'eventos.artistas_sub':'Cinco artistas de primer nivel',
    'eventos.baile':       'Baile',
    'eventos.cante':       'Cante',
    'eventos.guitarra':    'Guitarra',
    'eventos.tardeos_label':'Tardeos flamencos',
    'eventos.tardeos_title':'Los Claveles',
    'eventos.tardeos_sub': 'Fiestas flamencas para bailar y disfrutar',
    'eventos.tardeo_desc_granollers':'Tarde flamenca con música en vivo, baile y ambiente auténtico. La fiesta que no te puedes perder.',
    'eventos.tardeo_desc_costa':'Tardeo flamenco en una de las discotecas más emblemáticas de la zona alta de Barcelona. Música, baile y la mejor energía.',
    'eventos.otros_label': 'Otros eventos',
    'eventos.video_label': 'El espectáculo',
    'eventos.video_title': 'Siéntelo antes de vivirlo',
    'eventos.video_sub':   'Flamenco en estado puro',
    'eventos.granollers_location':'Granollers',
    'eventos.cta_title':   '¿Quieres vivir el flamenco?',
    'eventos.cta_sub':     'Reserva tu entrada y vive una experiencia inolvidable',
    'eventos.cta_btn':     'Reservar ahora',
    /* Properes dates dinàmiques (js/proximas-fechas.js) */
    'pf.label_generico': 'Próximos pases',
    'pf.label_proximo':  'Próximo pase',
    'pf.badge_artistas': 'Artistas',
    'pf.badge_envivo':   'En vivo',
    'pf.elige':          'Elige tu fecha',
    'pf.aforo':          'Aforo reducido · Plazas limitadas',
    'pf.desde':          'Entradas desde',
    'pf.ultimas':        'Últimas plazas',
    'pf.agotado':        'Agotado',
    'pf.disponible':     'Disponible',
    'pf.cta_generico':   'Ver fechas y reservar',
    'pf.cta_fecha':      'Reservar · {dia}',
    'pf.otras':          'Otras fechas',
    'pf.todas':          'Todas las fechas',
    'pf.reservar':       'Reservar',
    'pf.prog_label':     'Próximas fechas',
    'pf.prog_title':     'Programa de espectáculos',
    'pf.prog_sub':       'Consulta disponibilidad y reserva tu plaza',
    'pf.th_fecha':       'Fecha',
    'pf.th_hora':        'Hora',
    'pf.th_espectaculo': 'Espectáculo',
    'pf.th_plazas':      'Plazas',
    'pf.tabla_fallback': 'Consulta las próximas fechas y la disponibilidad en tiempo real',
    'pf.ver_fechas':     'Ver fechas',
    /* Eventos privados, talleres y formularios */
    "nav.privados": "Eventos privados",
    "pv.eyebrow": "Bodas · Empresas · Celebraciones",
    "pv.title": "Flamenco en vivo para tu evento",
    "pv.sub": "Llevamos a nuestros artistas a tu celebración",
    "pv.desc": "Baile, cante y guitarra en directo, con un espectáculo pensado para tu espacio, tu horario y tus invitados.",
    "pv.cta": "Pedir presupuesto",
    "pv.ver": "Ver los formatos",
    "pv.foto": "Evento privado en Barcelona, 2026",
    "pv.f_title": "Elige cómo suena tu evento",
    "pv.f_sub": "Cada formato se puede combinar con los demás",
    "pv.f1_t": "Cuadro flamenco",
    "pv.f1_d": "Baile, cante y guitarra en directo. El formato que reúne a todos los invitados alrededor de los artistas.",
    "pv.f2_t": "Guitarra en vivo",
    "pv.f2_d": "Para recibir a los invitados, una ceremonia, un cóctel o una cena.",
    "pv.f3_t": "Cante en directo",
    "pv.f3_d": "Voz y guitarra para los momentos más íntimos.",
    "pv.f4_t": "Grupo de rumba",
    "pv.f4_d": "Música en directo para que la fiesta se ponga a bailar.",
    "pv.f5_t": "Masterclass",
    "pv.f5_d": "Una clase de flamenco para tus invitados o tu equipo. No hace falta experiencia.",
    "pv.o_title": "¿Para qué ocasión?",
    "pv.o1": "Una boda",
    "pv.o5": "Una comunión o bautizo",
    "pv.o_sub": "Elige una y te preparamos la propuesta",
    "pv.o2": "Una cena o evento de empresa",
    "pv.o3": "Un cumpleaños o fiesta privada",
    "pv.o4": "Un hotel, restaurante o espacio",
    "pv.v_title": "Así se vive de cerca",
    "pv.v_desc": "Vídeo real de un evento privado, con nuestras bailaoras en plena actuación.",
    "snd.on": "Escuchar música",
    "snd.off": "Parar música",
    "pv.v_cue": "Ver el vídeo",
    "pv.s1_t": "Nos cuentas tu evento",
    "pv.s1_d": "Fecha, lugar, número de invitados y qué ambiente buscas.",
    "pv.s2_t": "Te enviamos una propuesta",
    "pv.s2_d": "Con el formato, los artistas, la duración y el precio.",
    "pv.s3_t": "Nosotros ponemos el arte",
    "pv.s3_d": "Coordinamos con tu espacio y tú disfrutas con los tuyos.",
    "pv.form_title": "Cuéntanos qué estás organizando",
    "pv.form_sub": "Cuantos más datos nos des, más ajustado será el presupuesto.",
    "pv.home_title": "Lleva el flamenco a tu evento",
    "pv.home_desc": "Bodas, cenas de empresa y fiestas privadas con nuestros artistas en directo. Tú pones el lugar y nosotros el arte.",
    "pv.home_cta": "Ver eventos privados",
    "gal.eventos": "Evento privado",
    "fm.nombre": "Nombre *",
    "fm.email": "Email *",
    "fm.tel": "Teléfono",
    "fm.tipo": "Tipo de evento",
    "fm.elige": "Selecciona...",
    "fm.t1": "Boda",
    "fm.t2": "Evento de empresa",
    "fm.t3": "Comunión o bautizo",
    "fm.t4": "Cumpleaños o fiesta privada",
    "fm.t5": "Hotel, restaurante o espacio",
    "fm.t6": "Otro",
    "fm.fecha": "Fecha aproximada",
    "fm.lugar": "Población o lugar",
    "fm.inv": "Número de invitados",
    "fm.formato": "Qué te interesa",
    "fm.msg": "Mensaje *",
    "fm.nota": "* Campos obligatorios. Usaremos tus datos solo para responder a tu solicitud.",
    "fm.enviar": "Enviar solicitud",
    "fm.enviando": "Enviando...",
    "fm.ok": "Solicitud enviada. Te responderemos por correo o por teléfono lo antes posible.",
    "fm.manual": "Hemos preparado un correo con tus datos: solo falta que lo envíes. Si no se ha abierto, mándanoslo por WhatsApp.",
    "fm.error": "No hemos podido enviar la solicitud. Tus datos siguen aquí: mándanoslos por WhatsApp o por correo.",
    "fm.wa": "Enviar por WhatsApp",
    "fm.mail": "Abrir el correo",
    "fm.serv": "Servicio de interés",
    "fm.v1": "Tablao Flamenco",
    "fm.v2": "Talleres",
    "fm.v3": "Clases de baile",
    "fm.v4": "Evento privado",
    "tl.eyebrow": "Empresas · Centros · Grupos",
    "tl.title": "Talleres de Flamenco",
    "tl.sub": "Tu equipo, bailando en una hora",
    "tl.cta": "Solicitar taller",
    "tl.i_title": "El flamenco llega a tu espacio",
    "tl.i_1": "Talleres a medida para empresas, escuelas, centros culturales, asociaciones y grupos privados. Nos adaptamos a tu espacio, a tu nivel y a lo que buscas.",
    "tl.i_2": "No hace falta experiencia: palmas, compás y los primeros pasos, con profesores que también suben al escenario.",
    "tl.c1_k": "Team building",
    "tl.c1_t": "Talleres de empresa",
    "tl.c1_d": "Un team building diferente para tu equipo: escuchar, coordinarse y reírse juntos. Puedes rematarla con una actuación en directo de nuestros artistas.",
    "tl.c1_b": "Pedir presupuesto",
    "tl.c2_k": "Cultura",
    "tl.c2_t": "Centros y entidades",
    "tl.c2_d": "Centros cívicos, bibliotecas, asociaciones de vecinos y centros culturales municipales.",
    "tl.c3_k": "Privado",
    "tl.c3_t": "Grupos privados",
    "tl.c3_d": "Despedidas, cumpleaños y grupos de amigos que quieren hacer algo distinto.",
    "tl.cb": "Consultar",
    "tl.s_title": "Cómo funciona",
    "tl.s1_t": "Nos contactas",
    "tl.s1_d": "Cuéntanos cuántos sois, el nivel, el espacio y la fecha.",
    "tl.s2_t": "Diseñamos el taller",
    "tl.s2_d": "Te proponemos duración, contenido y número de profesores.",
    "tl.s3_t": "¡Flamenco!",
    "tl.s3_d": "Vamos a tu espacio o venís al nuestro. Solo hay que traer ganas.",
    "tl.d_title": "Detalles del taller",
    "tl.d1_t": "Duración",
    "tl.d1_d": "De 1 a 4 horas según el formato. También intensivos de un día completo.",
    "tl.d2_t": "Grupos",
    "tl.d2_d": "Mínimo 6 personas, sin máximo. Adaptamos el número de profesores.",
    "tl.d3_t": "Ubicación",
    "tl.d3_d": "En tus instalaciones o en nuestro espacio en Barcelona.",
    "tl.d4_t": "Idiomas",
    "tl.d4_d": "Español, catalán e inglés.",
    "tl.f_title": "Cuéntanos qué necesitas y te enviamos una propuesta",
    /* Menú, fiestas y tarjetas de la home */
    "nav.fiestas": "Fiestas",
    "hs.tablao_d": "Flamenco puro en un espacio íntimo. Cante, toque y baile a un palmo del público.",
    "hs.tablao_c": "Ver el tablao",
    "hs.priv_d": "Bodas, cenas de empresa y celebraciones con nuestros artistas en directo, donde tú digas.",
    "hs.priv_c": "Pedir presupuesto",
    "hs.fies_d": "Los tardeos de Los Claveles: música en vivo, baile y buen ambiente en Barcelona y Granollers.",
    "hs.fies_c": "Ver las fiestas",
    "hs.clas_t": "Clases de baile",
    "hs.clas_d": "Sevillanas y flamenco para adultos de todos los niveles, desde cero.",
    "hs.clas_c": "Ver horarios",
    "fs.title": "Fiestas flamencas",
    "fs.sub": "Los tardeos de Los Claveles, en Barcelona y Granollers",
    "fs.priv": "¿Quieres una fiesta solo para los tuyos?",
    "pv.taller": "Ver los talleres para grupos",
    "fs.desc": "Sevillanas, rumba y mucha gente con ganas de bailar. Ven en pareja, con amigos o por tu cuenta.",
    "fs.busca": "¿Buscas los tardeos de Los Claveles?",
    "lv.1": "Nivel 1",
    "lv.1t": "Iniciación",
    "lv.1d": "Sin experiencia previa necesaria. Aprendemos los fundamentos: postura, braceo, palmas y primeros pasos. Un punto de partida seguro y divertido.",
    "lv.2": "Nivel 2",
    "lv.2t": "Medio",
    "lv.2d": "Para quienes ya tienen base. Ampliamos el vocabulario de movimientos y trabajamos el compás con más profundidad.",
    "lv.3": "Nivel 3",
    "lv.3t": "Avanzado / Técnica",
    "lv.3d": "Para bailaoras y bailaores con experiencia. Trabajo técnico avanzado e improvisación.",
    "lv.h": "Niveles disponibles",
    "fs.gra_ok": "La fiesta del 21 de noviembre agotó las entradas.",
    "fs.ver": "Ver el vídeo",
    "fs.real_t": "Así se vive un tardeo",
    "fs.real_s": "Más de 20 fiestas, y seguimos bailando. Los vídeos completos, en Instagram.",
    'footer.services': 'Servicios',
    'footer.company':  'Compañía',
    'footer.contact':  'Contacto',
    'footer.about':    'Sobre nosotros',
    'footer.artists':  'Artistas',
    'footer.gallery':  'Galería',
    'footer.press':    'Prensa',
    'footer.privacy':  'Privacidad',
    'footer.terms':    'Términos',
    'footer.desc':     'La experiencia más auténtica del flamenco en Barcelona.',
    'footer.copy':     '© 2026 Flamenco & Events Barcelona. Todos los derechos reservados.',
    'clases.centros_label':  'Nuestros centros',
    'clases.centros_title':  '¿Dónde bailamos?',
    'clases.centros_sub':    'Cinco centros repartidos por Barcelona y Granollers',
    'clases.dia_label':      'Día',
    'clases.horario_label':  'Horario',
    'clases.nivel_label':    'Nivel',
    'clases.telefono_label': 'Teléfono',
    'clases.apuntarme':      'Apuntarme',
    'clases.ubicacion_pendiente': 'Ubicación a confirmar',
    'clases.booking_label':  'Inscripción y precios',
    'clases.booking_title':  'Reserva tu plaza',
    'clases.booking_desc':   'Las inscripciones, los precios y la disponibilidad de cada centro se gestionan a través de nuestra plataforma de reservas.',
    'clases.booking_btn':    'Ir a reservas',
    'clases.como_llegar':    'Cómo llegar',
    'clases.tagline':        'Donde aprender disfrutando',
  },
  ca: {
    'nav.tablao':   'Tablao',
    'nav.talleres': 'Tallers',
    'nav.clases':   'Classes',
    'nav.galeria':  'Galeria',
    'nav.about':    'Qui som',
    'nav.contacto': 'Contacte',
    'nav.inicio':   'Inici',
    'nav.eventos':  'Esdeveniments',
    'nav.cta':      'Reservar',
    'eventos.eyebrow':     'Propers esdeveniments',
    'eventos.title':       'Esdeveniments',
    'eventos.subtitle':    'Nits úniques de flamenc',
    'eventos.featured_label': 'Nit única',
    'eventos.julio':       'JUL',
    'eventos.tablao_title':'Tablao Flamenc',
    'eventos.tablao_desc': 'Una hora de flamenc pur amb cinc artistes de primer nivell. Ball, cant i guitarra a un pam del públic al nostre tablao íntim de la zona alta de Barcelona.',
    'eventos.pendiente':   'Pendent confirmar',
    'eventos.hora_label':  'Hora',
    'eventos.lugar_label': 'Lloc',
    'eventos.duracion_label':'Durada',
    'eventos.artistas_label':'En escena',
    'eventos.artistas_title':'Els artistes',
    'eventos.artistas_sub':'Cinc artistes de primer nivell',
    'eventos.baile':       'Ball',
    'eventos.cante':       'Cant',
    'eventos.guitarra':    'Guitarra',
    'eventos.tardeos_label':'Tardejos flamencs',
    'eventos.tardeos_title':'Los Claveles',
    'eventos.tardeos_sub': 'Festes flamenques per ballar i gaudir',
    'eventos.tardeo_desc_granollers':'Tarda flamenca amb música en directe, ball i ambient autèntic. La festa que no et pots perdre.',
    'eventos.tardeo_desc_costa':'Tardejo flamenc en una de les discoteques més emblemàtiques de la zona alta de Barcelona. Música, ball i la millor energia.',
    'eventos.otros_label': 'Altres esdeveniments',
    'eventos.video_label': "L'espectacle",
    'eventos.video_title': 'Sent-lo abans de viure-ho',
    'eventos.video_sub':   'Flamenc en estat pur',
    'eventos.granollers_location':'Granollers',
    'eventos.cta_title':   'Vols viure el flamenc?',
    'eventos.cta_sub':     'Reserva la teva entrada i viu una experiència inoblidable',
    'eventos.cta_btn':     'Reservar ara',
    /* Properes dates dinàmiques (js/proximas-fechas.js) */
    'pf.label_generico': 'Propers passis',
    'pf.label_proximo':  'Proper passi',
    'pf.badge_artistas': 'Artistes',
    'pf.badge_envivo':   'En directe',
    'pf.elige':          'Tria la teva data',
    'pf.aforo':          'Aforament reduït · Places limitades',
    'pf.desde':          'Entrades des de',
    'pf.ultimas':        'Últimes places',
    'pf.agotado':        'Exhaurit',
    'pf.disponible':     'Disponible',
    'pf.cta_generico':   'Veure dates i reservar',
    'pf.cta_fecha':      'Reservar · {dia}',
    'pf.otras':          'Altres dates',
    'pf.todas':          'Totes les dates',
    'pf.reservar':       'Reservar',
    'pf.prog_label':     'Properes dates',
    'pf.prog_title':     "Programa d'espectacles",
    'pf.prog_sub':       'Consulta la disponibilitat i reserva la teva plaça',
    'pf.th_fecha':       'Data',
    'pf.th_hora':        'Hora',
    'pf.th_espectaculo': 'Espectacle',
    'pf.th_plazas':      'Places',
    'pf.tabla_fallback': 'Consulta les properes dates i la disponibilitat en temps real',
    'pf.ver_fechas':     'Veure dates',
    /* Eventos privados, talleres y formularios */
    "nav.privados": "Esdeveniments privats",
    "pv.eyebrow": "Casaments · Empreses · Celebracions",
    "pv.title": "Flamenc en viu per al teu esdeveniment",
    "pv.sub": "Portem els nostres artistes a la teva celebració",
    "pv.desc": "Ball, cant i guitarra en directe, amb un espectacle pensat per al teu espai, el teu horari i els teus convidats.",
    "pv.cta": "Demanar pressupost",
    "pv.ver": "Veure els formats",
    "pv.foto": "Esdeveniment privat a Barcelona, 2026",
    "pv.f_title": "Tria com sona el teu esdeveniment",
    "pv.f_sub": "Cada format es pot combinar amb els altres",
    "pv.f1_t": "Quadre flamenc",
    "pv.f1_d": "Ball, cant i guitarra en directe. El format que reuneix tots els convidats al voltant dels artistes.",
    "pv.f2_t": "Guitarra en viu",
    "pv.f2_d": "Per rebre els convidats, una cerimònia, un còctel o un sopar.",
    "pv.f3_t": "Cant en directe",
    "pv.f3_d": "Veu i guitarra per als moments més íntims.",
    "pv.f4_t": "Grup de rumba",
    "pv.f4_d": "Música en directe perquè la festa es posi a ballar.",
    "pv.f5_t": "Masterclass",
    "pv.f5_d": "Una classe de flamenc per als teus convidats o el teu equip. No cal experiència.",
    "pv.o_title": "Per a quina ocasió?",
    "pv.o1": "Un casament",
    "pv.o5": "Una comunió o bateig",
    "pv.o_sub": "Tria’n una i et preparem la proposta",
    "pv.o2": "Un sopar o esdeveniment d’empresa",
    "pv.o3": "Un aniversari o festa privada",
    "pv.o4": "Un hotel, restaurant o espai",
    "pv.v_title": "Així es viu de prop",
    "pv.v_desc": "Vídeo real d’un esdeveniment privat, amb les nostres ballaores en plena actuació.",
    "snd.on": "Escoltar música",
    "snd.off": "Aturar música",
    "pv.v_cue": "Veure el vídeo",
    "pv.s1_t": "Ens expliques el teu esdeveniment",
    "pv.s1_d": "Data, lloc, nombre de convidats i quin ambient busques.",
    "pv.s2_t": "T’enviem una proposta",
    "pv.s2_d": "Amb el format, els artistes, la durada i el preu.",
    "pv.s3_t": "Nosaltres hi posem l’art",
    "pv.s3_d": "Ens coordinem amb el teu espai i tu gaudeixes amb els teus.",
    "pv.form_title": "Explica’ns què estàs organitzant",
    "pv.form_sub": "Com més dades ens donis, més ajustat serà el pressupost.",
    "pv.home_title": "Porta el flamenc al teu esdeveniment",
    "pv.home_desc": "Casaments, sopars d’empresa i festes privades amb els nostres artistes en directe. Tu hi poses el lloc i nosaltres l’art.",
    "pv.home_cta": "Veure esdeveniments privats",
    "gal.eventos": "Esdeveniment privat",
    "fm.nombre": "Nom *",
    "fm.email": "Correu *",
    "fm.tel": "Telèfon",
    "fm.tipo": "Tipus d’esdeveniment",
    "fm.elige": "Selecciona...",
    "fm.t1": "Casament",
    "fm.t2": "Esdeveniment d’empresa",
    "fm.t3": "Comunió o bateig",
    "fm.t4": "Aniversari o festa privada",
    "fm.t5": "Hotel, restaurant o espai",
    "fm.t6": "Altres",
    "fm.fecha": "Data aproximada",
    "fm.lugar": "Població o lloc",
    "fm.inv": "Nombre de convidats",
    "fm.formato": "Què t’interessa",
    "fm.msg": "Missatge *",
    "fm.nota": "* Camps obligatoris. Farem servir les teves dades només per respondre la teva sol·licitud.",
    "fm.enviar": "Enviar sol·licitud",
    "fm.enviando": "Enviant...",
    "fm.ok": "Sol·licitud enviada. Et respondrem per correu o per telèfon al més aviat possible.",
    "fm.manual": "Hem preparat un correu amb les teves dades: només falta que l’enviïs. Si no s’ha obert, envia’ns-ho per WhatsApp.",
    "fm.error": "No hem pogut enviar la sol·licitud. Les teves dades encara són aquí: envia’ns-les per WhatsApp o per correu.",
    "fm.wa": "Enviar per WhatsApp",
    "fm.mail": "Obrir el correu",
    "fm.serv": "Servei d’interès",
    "fm.v1": "Tablao Flamenc",
    "fm.v2": "Tallers",
    "fm.v3": "Classes de ball",
    "fm.v4": "Esdeveniment privat",
    "tl.eyebrow": "Empreses · Centres · Grups",
    "tl.title": "Tallers de Flamenc",
    "tl.sub": "El teu equip, ballant en una hora",
    "tl.cta": "Sol·licitar taller",
    "tl.i_title": "El flamenc arriba al teu espai",
    "tl.i_1": "Tallers a mida per a empreses, escoles, centres culturals, associacions i grups privats. Ens adaptem al teu espai, al teu nivell i al que busques.",
    "tl.i_2": "No cal experiència: palmes, compàs i els primers passos, amb professors que també pugen a l’escenari.",
    "tl.c1_k": "Team building",
    "tl.c1_t": "Tallers d’empresa",
    "tl.c1_d": "Un team building diferent per al teu equip: escoltar, coordinar-se i riure plegats. La pots rematar amb una actuació en directe dels nostres artistes.",
    "tl.c1_b": "Demanar pressupost",
    "tl.c2_k": "Cultura",
    "tl.c2_t": "Centres i entitats",
    "tl.c2_d": "Centres cívics, biblioteques, associacions de veïns i centres culturals municipals.",
    "tl.c3_k": "Privat",
    "tl.c3_t": "Grups privats",
    "tl.c3_d": "Comiats, aniversaris i grups d’amics que volen fer una cosa diferent.",
    "tl.cb": "Consultar",
    "tl.s_title": "Com funciona",
    "tl.s1_t": "Ens contactes",
    "tl.s1_d": "Explica’ns quants sou, el nivell, l’espai i la data.",
    "tl.s2_t": "Dissenyem el taller",
    "tl.s2_d": "Et proposem durada, contingut i nombre de professors.",
    "tl.s3_t": "Flamenc!",
    "tl.s3_d": "Venim al teu espai o veniu al nostre. Només cal portar ganes.",
    "tl.d_title": "Detalls del taller",
    "tl.d1_t": "Durada",
    "tl.d1_d": "D’1 a 4 hores segons el format. També intensius de tot un dia.",
    "tl.d2_t": "Grups",
    "tl.d2_d": "Mínim 6 persones, sense màxim. Adaptem el nombre de professors.",
    "tl.d3_t": "Ubicació",
    "tl.d3_d": "A les teves instal·lacions o al nostre espai a Barcelona.",
    "tl.d4_t": "Idiomes",
    "tl.d4_d": "Castellà, català i anglès.",
    "tl.f_title": "Explica’ns què necessites i t’enviem una proposta",
    /* Menú, fiestas y tarjetas de la home */
    "nav.fiestas": "Festes",
    "hs.tablao_d": "Flamenc pur en un espai íntim. Cant, toc i ball a un pam del públic.",
    "hs.tablao_c": "Veure el tablao",
    "hs.priv_d": "Casaments, sopars d’empresa i celebracions amb els nostres artistes en directe, on tu diguis.",
    "hs.priv_c": "Demanar pressupost",
    "hs.fies_d": "Els tardeos de Los Claveles: música en viu, ball i bon ambient a Barcelona i Granollers.",
    "hs.fies_c": "Veure les festes",
    "hs.clas_t": "Classes de ball",
    "hs.clas_d": "Sevillanes i flamenc per a adults de tots els nivells, des de zero.",
    "hs.clas_c": "Veure horaris",
    "fs.title": "Festes flamenques",
    "fs.sub": "Els tardeos de Los Claveles, a Barcelona i Granollers",
    "fs.priv": "Vols una festa només per als teus?",
    "pv.taller": "Veure els tallers per a grups",
    "fs.desc": "Sevillanes, rumba i molta gent amb ganes de ballar. Vine en parella, amb amics o pel teu compte.",
    "fs.busca": "Busques els tardeos de Los Claveles?",
    "lv.1": "Nivell 1",
    "lv.1t": "Iniciació",
    "lv.1d": "No cal experiència. Aprenem els fonaments: postura, braceig, palmes i primers passos. Un punt de partida segur i divertit.",
    "lv.2": "Nivell 2",
    "lv.2t": "Mitjà",
    "lv.2d": "Per a qui ja té base. Ampliem el vocabulari de moviments i treballem el compàs amb més profunditat.",
    "lv.3": "Nivell 3",
    "lv.3t": "Avançat / Tècnica",
    "lv.3d": "Per a ballaores i ballaors amb experiència. Treball tècnic avançat i improvisació.",
    "lv.h": "Nivells disponibles",
    "fs.gra_ok": "La festa del 21 de novembre va esgotar les entrades.",
    "fs.ver": "Veure el vídeo",
    "fs.real_t": "Així es viu un tardeo",
    "fs.real_s": "Més de 20 festes, i continuem ballant. Els vídeos sencers, a Instagram.",
    'footer.services': 'Serveis',
    'footer.company':  'Companyia',
    'footer.contact':  'Contacte',
    'footer.about':    'Qui som',
    'footer.artists':  'Artistes',
    'footer.gallery':  'Galeria',
    'footer.press':    'Premsa',
    'footer.privacy':  'Privadesa',
    'footer.terms':    'Condicions',
    'footer.desc':     'L\'experiència més autèntica del flamenc a Barcelona.',
    'footer.copy':     '© 2026 Flamenco & Events Barcelona. Tots els drets reservats.',
    'clases.centros_label':  'Els nostres centres',
    'clases.centros_title':  'On ballem?',
    'clases.centros_sub':    'Cinc centres repartits per Barcelona i Granollers',
    'clases.dia_label':      'Dia',
    'clases.horario_label':  'Horari',
    'clases.nivel_label':    'Nivell',
    'clases.telefono_label': 'Telèfon',
    'clases.apuntarme':      'Apuntar-me',
    'clases.ubicacion_pendiente': 'Ubicació a confirmar',
    'clases.booking_label':  'Inscripció i preus',
    'clases.booking_title':  'Reserva la teva plaça',
    'clases.booking_desc':   'Les inscripcions, els preus i la disponibilitat de cada centre es gestionen a través de la nostra plataforma de reserves.',
    'clases.booking_btn':    'Anar a reserves',
    'clases.como_llegar':    'Com arribar-hi',
    'clases.tagline':        'On aprendre gaudint',
  },
  en: {
    'nav.tablao':   'Tablao',
    'nav.talleres': 'Workshops',
    'nav.clases':   'Classes',
    'nav.galeria':  'Gallery',
    'nav.about':    'About us',
    'nav.contacto': 'Contact',
    'nav.inicio':   'Home',
    'nav.eventos':  'Events',
    'nav.cta':      'Book now',
    'eventos.eyebrow':     'Upcoming events',
    'eventos.title':       'Events',
    'eventos.subtitle':    'Unique flamenco nights',
    'eventos.featured_label': 'One night only',
    'eventos.julio':       'JUL',
    'eventos.tablao_title':'Flamenco Tablao',
    'eventos.tablao_desc': 'One hour of pure flamenco with five top-level artists. Dance, singing and guitar up close in our intimate tablao in Barcelona\'s uptown.',
    'eventos.pendiente':   'To be confirmed',
    'eventos.hora_label':  'Time',
    'eventos.lugar_label': 'Venue',
    'eventos.duracion_label':'Duration',
    'eventos.artistas_label':'On stage',
    'eventos.artistas_title':'The artists',
    'eventos.artistas_sub':'Five top-level performers',
    'eventos.baile':       'Dance',
    'eventos.cante':       'Singing',
    'eventos.guitarra':    'Guitar',
    'eventos.tardeos_label':'Flamenco afternoon parties',
    'eventos.tardeos_title':'Los Claveles',
    'eventos.tardeos_sub': 'Flamenco parties to dance and enjoy',
    'eventos.tardeo_desc_granollers':'Flamenco afternoon with live music, dance and authentic atmosphere. The party you can\'t miss.',
    'eventos.tardeo_desc_costa':'Flamenco afternoon party at one of the most iconic clubs in Barcelona\'s uptown. Music, dance and the best energy.',
    'eventos.otros_label': 'Other events',
    'eventos.video_label': 'The show',
    'eventos.video_title': 'Feel it before you live it',
    'eventos.video_sub':   'Pure flamenco',
    'eventos.granollers_location':'Granollers',
    'eventos.cta_title':   'Ready to experience flamenco?',
    'eventos.cta_sub':     'Book your ticket and live an unforgettable experience',
    'eventos.cta_btn':     'Book now',
    /* Properes dates dinàmiques (js/proximas-fechas.js) */
    'pf.label_generico': 'Upcoming shows',
    'pf.label_proximo':  'Next show',
    'pf.badge_artistas': 'Artists',
    'pf.badge_envivo':   'Live',
    'pf.elige':          'Pick your night',
    'pf.aforo':          'Intimate venue · Limited seats',
    'pf.desde':          'Tickets from',
    'pf.ultimas':        'Last seats',
    'pf.agotado':        'Sold out',
    'pf.disponible':     'Available',
    'pf.cta_generico':   'See dates & book',
    'pf.cta_fecha':      'Book · {dia}',
    'pf.otras':          'More dates',
    'pf.todas':          'All dates',
    'pf.reservar':       'Book',
    'pf.prog_label':     'Upcoming dates',
    'pf.prog_title':     'Show programme',
    'pf.prog_sub':       'Check availability and book your seat',
    'pf.th_fecha':       'Date',
    'pf.th_hora':        'Time',
    'pf.th_espectaculo': 'Show',
    'pf.th_plazas':      'Seats',
    'pf.tabla_fallback': 'Check upcoming dates and live availability',
    'pf.ver_fechas':     'See dates',
    /* Eventos privados, talleres y formularios */
    "nav.privados": "Private events",
    "pv.eyebrow": "Weddings · Companies · Celebrations",
    "pv.title": "Live flamenco for your event",
    "pv.sub": "We bring our artists to your celebration",
    "pv.desc": "Live dance, singing and guitar, in a show designed around your venue, your schedule and your guests.",
    "pv.cta": "Request a quote",
    "pv.ver": "See the formats",
    "pv.foto": "Private event in Barcelona, 2026",
    "pv.f_title": "Choose how your event sounds",
    "pv.f_sub": "Every format can be combined with the others",
    "pv.f1_t": "Full flamenco show",
    "pv.f1_d": "Live dance, singing and guitar. The format that gathers every guest around the artists.",
    "pv.f2_t": "Live guitar",
    "pv.f2_d": "For welcoming guests, a ceremony, cocktails or dinner.",
    "pv.f3_t": "Live singing",
    "pv.f3_d": "Voice and guitar for the most intimate moments.",
    "pv.f4_t": "Rumba band",
    "pv.f4_d": "Live music to get the whole party dancing.",
    "pv.f5_t": "Masterclass",
    "pv.f5_d": "A flamenco class for your guests or your team. No experience needed.",
    "pv.o_title": "What’s the occasion?",
    "pv.o1": "A wedding",
    "pv.o5": "A communion or christening",
    "pv.o_sub": "Pick one and we’ll prepare your proposal",
    "pv.o2": "A company dinner or event",
    "pv.o3": "A birthday or private party",
    "pv.o4": "A hotel, restaurant or venue",
    "pv.v_title": "What it feels like up close",
    "pv.v_desc": "Real footage from a private event, with our dancers mid-performance.",
    "snd.on": "Play music",
    "snd.off": "Stop music",
    "pv.v_cue": "Watch the video",
    "pv.s1_t": "Tell us about your event",
    "pv.s1_d": "Date, place, number of guests and the mood you want.",
    "pv.s2_t": "We send you a proposal",
    "pv.s2_d": "With the format, artists, length and price.",
    "pv.s3_t": "We bring the art",
    "pv.s3_d": "We coordinate with your venue while you enjoy your guests.",
    "pv.form_title": "Tell us what you are planning",
    "pv.form_sub": "The more you tell us, the more accurate the quote.",
    "pv.home_title": "Bring flamenco to your event",
    "pv.home_desc": "Weddings, company dinners and private parties with our artists live. You bring the venue, we bring the art.",
    "pv.home_cta": "See private events",
    "gal.eventos": "Private event",
    "fm.nombre": "Name *",
    "fm.email": "Email *",
    "fm.tel": "Phone",
    "fm.tipo": "Type of event",
    "fm.elige": "Select...",
    "fm.t1": "Wedding",
    "fm.t2": "Company event",
    "fm.t3": "Communion or christening",
    "fm.t4": "Birthday or private party",
    "fm.t5": "Hotel, restaurant or venue",
    "fm.t6": "Other",
    "fm.fecha": "Approximate date",
    "fm.lugar": "Town or venue",
    "fm.inv": "Number of guests",
    "fm.formato": "What interests you",
    "fm.msg": "Message *",
    "fm.nota": "* Required fields. We will only use your details to reply to your request.",
    "fm.enviar": "Send request",
    "fm.enviando": "Sending...",
    "fm.ok": "Request sent. We will reply by email or phone as soon as possible.",
    "fm.manual": "We have prepared an email with your details: you just need to send it. If it did not open, send it to us on WhatsApp.",
    "fm.error": "We could not send your request. Your details are still here: send them by WhatsApp or email.",
    "fm.wa": "Send on WhatsApp",
    "fm.mail": "Open email",
    "fm.serv": "Service of interest",
    "fm.v1": "Flamenco Tablao",
    "fm.v2": "Workshops",
    "fm.v3": "Dance classes",
    "fm.v4": "Private event",
    "tl.eyebrow": "Companies · Centres · Groups",
    "tl.title": "Flamenco Workshops",
    "tl.sub": "Your team, dancing within an hour",
    "tl.cta": "Request a workshop",
    "tl.i_title": "Flamenco comes to your venue",
    "tl.i_1": "Tailored workshops for companies, schools, cultural centres, associations and private groups. We adapt to your space, your level and your goals.",
    "tl.i_2": "No experience needed: handclapping, rhythm and first steps, with teachers who also perform on stage.",
    "tl.c1_k": "Team building",
    "tl.c1_t": "Company workshops",
    "tl.c1_d": "Team building with a difference: listening, moving together and laughing together. You can finish with a live performance by our artists.",
    "tl.c1_b": "Request a quote",
    "tl.c2_k": "Culture",
    "tl.c2_t": "Centres and associations",
    "tl.c2_d": "Civic centres, libraries, neighbourhood associations and municipal cultural centres.",
    "tl.c3_k": "Private",
    "tl.c3_t": "Private groups",
    "tl.c3_d": "Hen parties, birthdays and groups of friends who want something different.",
    "tl.cb": "Enquire",
    "tl.s_title": "How it works",
    "tl.s1_t": "Get in touch",
    "tl.s1_d": "Tell us your group size, level, venue and date.",
    "tl.s2_t": "We design the workshop",
    "tl.s2_d": "We propose the length, content and number of teachers.",
    "tl.s3_t": "Flamenco!",
    "tl.s3_d": "We come to you or you come to us. Just bring the enthusiasm.",
    "tl.d_title": "Workshop details",
    "tl.d1_t": "Length",
    "tl.d1_d": "From 1 to 4 hours depending on the format. Full-day intensives also available.",
    "tl.d2_t": "Groups",
    "tl.d2_d": "Minimum 6 people, no maximum. We adapt the number of teachers.",
    "tl.d3_t": "Location",
    "tl.d3_d": "At your premises or at our space in Barcelona.",
    "tl.d4_t": "Languages",
    "tl.d4_d": "Spanish, Catalan and English.",
    "tl.f_title": "Tell us what you need and we will send you a proposal",
    /* Menú, fiestas y tarjetas de la home */
    "nav.fiestas": "Parties",
    "hs.tablao_d": "Pure flamenco in an intimate space. Singing, guitar and dance up close.",
    "hs.tablao_c": "See the tablao",
    "hs.priv_d": "Weddings, company dinners and celebrations with our artists live, wherever you choose.",
    "hs.priv_c": "Request a quote",
    "hs.fies_d": "Los Claveles afternoon parties: live music, dancing and great atmosphere in Barcelona and Granollers.",
    "hs.fies_c": "See the parties",
    "hs.clas_t": "Dance classes",
    "hs.clas_d": "Sevillanas and flamenco for adults of all levels, from scratch.",
    "hs.clas_c": "See timetable",
    "fs.title": "Flamenco parties",
    "fs.sub": "Los Claveles afternoon parties, in Barcelona and Granollers",
    "fs.priv": "Want a party just for your group?",
    "pv.taller": "See our group workshops",
    "fs.desc": "Sevillanas, rumba and plenty of people ready to dance. Come as a couple, with friends or on your own.",
    "fs.busca": "Looking for the Los Claveles parties?",
    "lv.1": "Level 1",
    "lv.1t": "Beginner",
    "lv.1d": "No experience needed. We learn the basics: posture, arm work, palmas and first steps. A safe and fun place to start.",
    "lv.2": "Level 2",
    "lv.2t": "Intermediate",
    "lv.2d": "For those who already have the basics. We widen your range of movement and work on compás in more depth.",
    "lv.3": "Level 3",
    "lv.3t": "Advanced / Technique",
    "lv.3d": "For experienced dancers. Advanced technique and improvisation.",
    "lv.h": "Available levels",
    "fs.gra_ok": "The 21 November party sold out.",
    "fs.ver": "Watch the video",
    "fs.real_t": "What a tardeo feels like",
    "fs.real_s": "Over 20 parties, and still dancing. Full videos on Instagram.",
    'footer.services': 'Services',
    'footer.company':  'Company',
    'footer.contact':  'Contact',
    'footer.about':    'About us',
    'footer.artists':  'Artists',
    'footer.gallery':  'Gallery',
    'footer.press':    'Press',
    'footer.privacy':  'Privacy',
    'footer.terms':    'Terms',
    'footer.desc':     'The most authentic flamenco experience in Barcelona.',
    'footer.copy':     '© 2026 Flamenco & Events Barcelona. All rights reserved.',
    'clases.centros_label':  'Our locations',
    'clases.centros_title':  'Where do we dance?',
    'clases.centros_sub':    'Five locations across Barcelona and Granollers',
    'clases.dia_label':      'Day',
    'clases.horario_label':  'Schedule',
    'clases.nivel_label':    'Level',
    'clases.telefono_label': 'Phone',
    'clases.apuntarme':      'Sign me up',
    'clases.ubicacion_pendiente': 'Location to be confirmed',
    'clases.booking_label':  'Enrolment and pricing',
    'clases.booking_title':  'Book your spot',
    'clases.booking_desc':   'Enrolment, pricing and availability for each location are managed through our booking platform.',
    'clases.booking_btn':    'Go to booking',
    'clases.como_llegar':    'Get directions',
    'clases.tagline':        'Where learning feels like play',
  }
};

/* ── Current page detection ──────────────────────────── */
function getCurrentPage() {
  const p = window.location.pathname.split('/').pop() || 'index.html';
  return p;
}

/* ── Nav HTML ────────────────────────────────────────── */
function buildNav(lang) {
  const t = i18n[lang];
  const page = getCurrentPage();
  const active = (href) => page === href ? 'active' : '';
  const root = document.querySelector('meta[name="root-path"]')?.content || '';
  return `
<nav class="nav" id="main-nav">
  <div class="nav-inner">
    <a href="${root}index.html" class="nav-logo">
      <img src="${root}assets/logo.jpg" alt="FEB">
      <span class="nav-logo-text">Flamenco &amp; Events<em>Barcelona</em></span>
    </a>
    <div class="nav-links">
      <a class="nav-link ${active('tablao.html')}" href="${root}tablao.html" data-i18n="nav.tablao">${t['nav.tablao']}</a>
      <a class="nav-link ${active('eventos.html')}" href="${root}eventos.html" data-i18n="nav.privados">${t['nav.privados']}</a>
      <a class="nav-link ${active('fiestas.html')}" href="${root}fiestas.html" data-i18n="nav.fiestas">${t['nav.fiestas']}</a>
      <a class="nav-link ${active('clases.html')}" href="${root}clases.html" data-i18n="nav.clases">${t['nav.clases']}</a>
      <a class="nav-link ${active('galeria.html')}" href="${root}galeria.html" data-i18n="nav.galeria">${t['nav.galeria']}</a>
    </div>
    <div class="lang-sw">
      <button class="lang-btn ${lang==='es'?'active':''}" data-lang="es">ES</button>
      <button class="lang-btn ${lang==='ca'?'active':''}" data-lang="ca">CA</button>
      <button class="lang-btn ${lang==='en'?'active':''}" data-lang="en">EN</button>
    </div>
    <a href="https://booking.flamencoeventsbarcelona.com" class="btn btn-sm btn-inverse nav-cta" data-i18n="nav.cta">${t['nav.cta']}</a>
    <button class="nav-burger" id="nav-burger" aria-label="Menú">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>
<div class="nav-mobile" id="nav-mobile">
  <a class="nav-link" href="${root}index.html" data-i18n="nav.inicio">${t['nav.inicio']}</a>
  <a class="nav-link" href="${root}tablao.html" data-i18n="nav.tablao">${t['nav.tablao']}</a>
  <a class="nav-link" href="${root}eventos.html" data-i18n="nav.privados">${t['nav.privados']}</a>
  <a class="nav-link" href="${root}fiestas.html" data-i18n="nav.fiestas">${t['nav.fiestas']}</a>
  <a class="nav-link" href="${root}clases.html" data-i18n="nav.clases">${t['nav.clases']}</a>
  <a class="nav-link" href="${root}galeria.html" data-i18n="nav.galeria">${t['nav.galeria']}</a>
  <a class="nav-link" href="${root}contacto.html" data-i18n="nav.contacto">${t['nav.contacto']}</a>
  <div class="lang-sw">
    <button class="lang-btn ${lang==='es'?'active':''}" data-lang="es">ES</button>
    <button class="lang-btn ${lang==='ca'?'active':''}" data-lang="ca">CA</button>
    <button class="lang-btn ${lang==='en'?'active':''}" data-lang="en">EN</button>
  </div>
  <a href="https://booking.flamencoeventsbarcelona.com" class="btn btn-md btn-inverse" data-i18n="nav.cta">${t['nav.cta']}</a>
</div>`;
}

/* ── Footer HTML ─────────────────────────────────────── */
function buildFooter(lang) {
  const t = i18n[lang];
  const root = document.querySelector('meta[name="root-path"]')?.content || '';
  return `
<footer class="footer">
  <div class="footer-grid">
    <div>
      <img src="${root}assets/logo.jpg" alt="Flamenco & Events Barcelona" style="width:80px;height:80px;margin-bottom:16px;display:block">
      <div class="footer-brand-name">Flamenco &amp; Events Barcelona</div>
      <div class="footer-tagline">Arte con Alma</div>
      <p class="footer-desc" data-i18n="footer.desc">${t['footer.desc']}</p>
    </div>
    <div>
      <div class="footer-heading" data-i18n="footer.services">${t['footer.services']}</div>
      <div class="footer-links">
        <a href="${root}tablao.html" class="footer-link" data-i18n="nav.tablao">${t['nav.tablao']}</a>
        <a href="${root}eventos.html" class="footer-link" data-i18n="nav.privados">${t['nav.privados']}</a>
        <a href="${root}fiestas.html" class="footer-link" data-i18n="nav.fiestas">${t['nav.fiestas']}</a>
        <a href="${root}clases.html" class="footer-link" data-i18n="nav.clases">${t['nav.clases']}</a>
        <a href="${root}talleres.html" class="footer-link" data-i18n="nav.talleres">${t['nav.talleres']}</a>
        <a href="${root}contacto.html" class="footer-link" data-i18n="nav.contacto">${t['nav.contacto']}</a>
      </div>
    </div>
    <div>
      <div class="footer-heading" data-i18n="footer.company">${t['footer.company']}</div>
      <div class="footer-links">
        <a href="${root}galeria.html"        class="footer-link" data-i18n="footer.gallery">${t['footer.gallery']}</a>
        <a href="${root}index.html"          class="footer-link" data-i18n="nav.inicio">${t['nav.inicio']}</a>
      </div>
    </div>
    <div>
      <div class="footer-heading" data-i18n="footer.contact">${t['footer.contact']}</div>
      <div class="footer-links">
        <span class="footer-link">Barcelona, Catalunya</span>
        <a href="mailto:info@flamencoeventsbarcelona.com" class="footer-link">info@flamencoevents<wbr>barcelona.com</a>
        <a href="https://www.flamencoeventsbarcelona.com" class="footer-link">flamencoeventsbarcelona.com</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <span data-i18n="footer.copy">${t['footer.copy']}</span>
    <div style="display:flex;gap:20px">
      <a href="#" class="footer-link" data-i18n="footer.privacy">${t['footer.privacy']}</a>
      <a href="#" class="footer-link" data-i18n="footer.terms">${t['footer.terms']}</a>
    </div>
    <p class="nx-credit" data-nx-credit>${nxCredit(lang)}</p>
  </div>
</footer>`;
}


/* ── Crèdit Nexmetis Tech · NexSocial ── */
const NX_CREDIT = {
  es: '<span class="nx-credit__part">Diseño web por <a href="https://nexmetis.nexsocial.org/" target="_blank" rel="noopener nofollow">Nexmetis Tech</a></span> <span class="nx-credit__sep" aria-hidden="true">·</span> <span class="nx-credit__part">División tecnológica de <a href="https://nexsocial.org/" target="_blank" rel="noopener nofollow">NexSocial SCCL</a></span>',
  ca: '<span class="nx-credit__part">Disseny web per <a href="https://nexmetis.nexsocial.org/" target="_blank" rel="noopener nofollow">Nexmetis Tech</a></span> <span class="nx-credit__sep" aria-hidden="true">·</span> <span class="nx-credit__part">Divisió tecnològica de <a href="https://nexsocial.org/" target="_blank" rel="noopener nofollow">NexSocial SCCL</a></span>',
  en: '<span class="nx-credit__part">Web design by <a href="https://nexmetis.nexsocial.org/" target="_blank" rel="noopener nofollow">Nexmetis Tech</a></span> <span class="nx-credit__sep" aria-hidden="true">·</span> <span class="nx-credit__part">Technology division of <a href="https://nexsocial.org/" target="_blank" rel="noopener nofollow">NexSocial SCCL</a></span>',
};
function nxCredit(lang) { return NX_CREDIT[lang] || NX_CREDIT.es; }

/* ── Apply translations ──────────────────────────────── */
function applyLang(lang) {
  const t = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll('[data-nx-credit]').forEach(el => { el.innerHTML = nxCredit(lang); });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.documentElement.lang = lang === 'ca' ? 'ca' : lang === 'en' ? 'en' : 'es';
  localStorage.setItem('feb-lang', lang);
}

/* ── Fade-in on scroll ───────────────────────────────── */
function initFadeUp() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}


/* ── Clases: render de centros (clases.html) ───────────
   Lee CLASES_DATA (js/clases-data.js) y pinta una card por
   centro activo, ordenadas por día de la semana (y hora de
   inicio dentro del mismo día). Se vuelve a llamar al cambiar
   de idioma. */
const DIAS_ORDEN = ['lunes','martes','miércoles','miercoles','jueves','viernes','sábado','sabado','domingo'];
function diaIndex(centro) {
  const key = (centro.dia.es || '').toLowerCase();
  const i = DIAS_ORDEN.indexOf(key);
  return i === -1 ? 99 : i;
}
function renderClasesCentros(lang) {
  const grid = document.getElementById('centros-grid');
  if (!grid || typeof CLASES_DATA === 'undefined') return;
  const t = i18n[lang];
  const pick = (obj) => obj ? (obj[lang] || obj.es) : null;

  const centros = CLASES_DATA
    .filter(c => c.estado !== 'pausado')
    .slice()
    .sort((a, b) => diaIndex(a) - diaIndex(b) || a.horarios[0].inicio.localeCompare(b.horarios[0].inicio));

  grid.innerHTML = centros.map(centro => {
    const filas = centro.horarios.map(h => `
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EBE3D2;color:#2A2520;font-size:.875rem">${h.inicio} – ${h.fin}</td>
          <td style="padding:8px 0;border-bottom:1px solid #EBE3D2;color:#6B6560;font-size:.875rem;text-align:right">${pick(h.nivel)}</td>
        </tr>`).join('');
    const poblacionTxt = centro.poblacion ? pick(centro.poblacion) : t['clases.ubicacion_pendiente'];
    const etiqueta = `${pick(centro.dia)} · ${poblacionTxt}`.toUpperCase();
    const tipoTxt = centro.tipo ? pick(centro.tipo) : '';
    const mapQ = encodeURIComponent(centro.mapQuery || centro.nombre);
    const mapa = centro.mapQuery ? `
          <div style="margin-top:14px;border:1px solid #EBE3D2;overflow:hidden">
            <iframe src="https://www.google.com/maps?q=${mapQ}&output=embed" width="100%" height="120" style="border:0;display:block" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="${centro.nombre}"></iframe>
          </div>
          <a href="https://www.google.com/maps/search/?api=1&query=${mapQ}" target="_blank" rel="noopener" style="font-size:.75rem;color:#9B1B30;margin-top:6px;display:inline-block">${t['clases.como_llegar']}</a>` : '';
    const imagen = centro.foto
      ? `<div class="card-img" style="height:190px;overflow:hidden"><img src="${centro.foto}" alt="${centro.nombre}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block"></div>`
      : `<div class="card-img" style="height:190px;overflow:hidden;background:linear-gradient(135deg,#2A2520,#4A4440)"></div>`;
    return `
      <div style="height:100%;display:flex;flex-direction:column">
        <div style="font-size:11px;font-weight:600;letter-spacing:.1em;color:var(--dorado);margin-bottom:8px">${etiqueta}</div>
        <div class="card fade-up" style="flex:1;display:flex;flex-direction:column">
          ${imagen}
          <div class="card-body" style="flex:1">
            ${tipoTxt ? `<div style="font-size:.75rem;color:#7A716A;font-style:italic">${tipoTxt}</div>` : ''}
            <div class="card-title">${centro.nombre}</div>
            <table style="width:100%;border-collapse:collapse;margin-top:8px">
              <thead><tr>
                <th style="text-align:left;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#7A716A;padding-bottom:6px;border-bottom:1px solid #EBE3D2">${t['clases.horario_label']}</th>
                <th style="text-align:right;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#7A716A;padding-bottom:6px;border-bottom:1px solid #EBE3D2">${t['clases.nivel_label']}</th>
              </tr></thead>
              <tbody>${filas}</tbody>
            </table>
            ${mapa}
            <div style="margin-top:auto;padding-top:16px;border-top:1px solid #EBE3D2">
              <a href="${centro.bookingUrl}" class="btn btn-sm btn-accent" style="width:100%;text-align:center;display:block">${t['clases.apuntarme']}</a>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* ── WhatsApp flotant ────────────────────────────────── */
function initWhatsApp(lang) {
  if (document.getElementById('wa-float')) return;
  const msg = {
    es: 'Hola! Quiero información para reservar en Flamenco & Events Barcelona.',
    ca: 'Hola! Vull informació per reservar a Flamenco & Events Barcelona.',
    en: 'Hi! I would like information to book at Flamenco & Events Barcelona.'
  }[lang] || 'Hola!';
  const a = document.createElement('a');
  a.id = 'wa-float';
  a.href = 'https://wa.me/34662432855?text=' + encodeURIComponent(msg);
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'WhatsApp');
  a.innerHTML = '<svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4 29l7.3-2.3c1.9 1 4 1.6 6.2 1.6h.5c6.6 0 12-5.3 12-11.9C30 8.3 24.6 3 18 3h-2zm0 2h2c5.5 0 10 4.4 10 9.9S23.5 26.3 18 26.3h-.5c-2 0-3.9-.6-5.6-1.6l-.7-.4-4.3 1.4 1.4-4.1-.5-.7c-1.4-1.8-2.1-3.9-2.1-6C5.7 9.4 10.5 5 16 5zm-4.4 5.1c-.3 0-.7.1-1 .5-.3.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.6 4.1 6.4 5.6 3.1 1.2 3.8 1 4.4.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5s-2.2-1.1-2.5-1.2c-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.8-2.1-1.2-2.8-.3-.7-.6-.6-.8-.6h-.9z"/></svg>';
  document.body.appendChild(a);
}

/* ── Init ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const lang = localStorage.getItem('feb-lang') || 'es';

  /* Inject nav */
  const navPh = document.getElementById('nav-placeholder');
  if (navPh) navPh.outerHTML = buildNav(lang);

  /* Inject footer */
  const ftPh = document.getElementById('footer-placeholder');
  if (ftPh) ftPh.outerHTML = buildFooter(lang);

  initWhatsApp(lang);

  /* Language buttons */
  document.addEventListener('click', e => {
    const btn = e.target.closest('.lang-btn');
    if (!btn) return;
    applyLang(btn.dataset.lang);
    /* Rebuild nav/footer in new lang */
    const nav = document.getElementById('main-nav');
    if (nav) { nav.outerHTML = buildNav(btn.dataset.lang) + (document.getElementById('nav-mobile')?.outerHTML || ''); }
    renderClasesCentros(btn.dataset.lang);
    initFadeUp();   // las cards recién repintadas necesitan su propio observer
  });

  /* Burger menu */
  document.addEventListener('click', e => {
    if (e.target.closest('#nav-burger')) {
      document.getElementById('nav-burger')?.classList.toggle('open');
      document.getElementById('nav-mobile')?.classList.toggle('open');
    } else if (!e.target.closest('.nav-mobile')) {
      document.getElementById('nav-burger')?.classList.remove('open');
      document.getElementById('nav-mobile')?.classList.remove('open');
    }
  });

  // Hide broken photo placeholders silently — shows gradient bg instead
  document.querySelectorAll('.photo-slot img').forEach(img => {
    img.addEventListener('error', () => { img.style.display = 'none'; });
  });

  renderClasesCentros(lang);   // pinta las cards ANTES de armar el observer de fade-up
  initFadeUp();
  initHeroVideo();
  initStrips();
  initRing();
  initCollageVideo();
  initHoverVideo();
  initAutoVideo();
  initMusica();
  if (lang !== 'es') applyLang(lang);
});

/* ── Hero: vídeo que entra sol als 10 s ──────────────────
   La imatge queda fixa i, passats N segons (data-hero-delay),
   el vídeo es fon per sobre sense tocar el scroll. Càrrega
   mandrosa, pausa quan el hero surt de pantalla, i bail-out
   en reduced-motion / estalvi de dades / xarxa lenta.        */
function initHeroVideo() {
  const hero = document.querySelector('.hero[data-hero-video]');
  if (!hero) return;
  const wrap = hero.querySelector('.hero-img');
  if (!wrap) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conn = navigator.connection || {};
  const slow = conn.saveData === true || /^(slow-)?2g$/.test(conn.effectiveType || '');
  if (reduced || slow) return;

  const src = hero.dataset.heroVideo;
  const poster = hero.dataset.heroPoster || '';
  const delay = parseInt(hero.dataset.heroDelay || '10000', 10);
  let video = null, onScreen = true;

  const reveal = () => {
    video = document.createElement('video');
    video.className = 'hero-video';
    video.muted = true; video.loop = true; video.playsInline = true;
    video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
    video.preload = 'auto';
    if (poster) video.poster = poster;
    video.setAttribute('aria-hidden', 'true');
    video.tabIndex = -1;

    /* Només fem la fosa quan hi ha prou buffer: evita el primer frame negre */
    const show = () => {
      hero.classList.add('has-video');
      hero.style.setProperty('--hero-video-op', '1');
      if (onScreen) video.play().catch(() => {});
    };
    video.addEventListener('canplay', show, { once: true });
    setTimeout(show, 2500); /* xarxa lenta: mostrem igualment */

    video.src = src;
    wrap.appendChild(video);
  };

  /* Precarreguem abans d'hora perquè als 10 s ja estigui llest */
  const warm = () => { const l = document.createElement('link'); l.rel = 'prefetch'; l.as = 'video'; l.href = src; document.head.appendChild(l); };
  if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 3000 }); else setTimeout(warm, 1200);

  setTimeout(reveal, delay);

  /* Estalvi de bateria: pausa si el hero no es veu o la pestanya s'amaga */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (!video) return;
      if (onScreen) video.play().catch(() => {}); else video.pause();
    }, { threshold: 0.05 }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => {
    if (!video) return;
    if (document.hidden) video.pause(); else if (onScreen) video.play().catch(() => {});
  });
}

/* ── Strips d'artistes (obre en gran) ───────────────────── */
function initStrips() {
  document.querySelectorAll('.strips').forEach(root => {
    const strips = [...root.querySelectorAll('.strip')];
    if (!strips.length) return;
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    const open = el => {
      strips.forEach(s => s.classList.toggle('is-open', s === el));
      root.classList.toggle('has-open', !!el);
      strips.forEach(s => s.setAttribute('aria-expanded', String(s === el)));
    };

    strips.forEach(s => {
      s.setAttribute('aria-expanded', 'false');
      s.addEventListener('click', () => open(s.classList.contains('is-open') && coarse ? null : s));
      s.addEventListener('focus', () => { if (!coarse) open(s); });
    });

    /* En tàctil obrim la primera perquè no es vegi una filera de tires buides */
    if (coarse) open(strips[0]);
  });
}

/* ── Anell de targetes (galeria) ─────────────────────────
   Sense `perspective`: cada targeta es projecta a mà.
   rotateY sense perspectiva = compressió horitzontal pura
   (scaleX = cos θ), que és exactament l'efecte de làmina
   que busquem i és 100% predictible a qualsevol pantalla. */
function initRing() {
  document.querySelectorAll('.ring').forEach(ring => {
    const cards = [...ring.querySelectorAll('.ring-card')];
    const n = cards.length;
    if (n < 3) return;

    const root = ring.closest('[data-ring-root]') || ring.parentElement;
    const counter = root ? root.querySelector('[data-ring-count]') : null;

    const step = 360 / n;
    let rot = 0, index = 0, hover = false;
    let W = 0, H = 0, Rx = 0, Ry = 0, cardW = 0, cardH = 0;
    const ZOOM = 1.06;   /* creixement de la targeta central en passar-hi el cursor */

    const measure = () => {
      W = ring.clientWidth; H = ring.clientHeight;
      cardH = Math.round(H * 0.92);
      cardW = Math.round(cardH * 0.72);
      Rx = Math.min(W * 0.42, cardW * 1.75);
      Ry = Math.round(H * 0.02);
      cards.forEach(c => { c.style.width = cardW + 'px'; c.style.height = cardH + 'px'; });
    };

    const render = () => {
      cards.forEach((c, i) => {
        /* angle relatiu al frontal, normalitzat a −180..180 */
        const a = ((i * step - rot + 540) % 360) - 180;
        const rad = a * Math.PI / 180;
        const cos = Math.cos(rad), sin = Math.sin(rad);
        const depth = (cos + 1) / 2;                   /* 0 = darrere, 1 = davant */
        const front = Math.abs(a) < step / 2;
        let s = 0.40 + 0.60 * Math.pow(depth, 5);      /* caiguda ràpida: el frontal mana */
        if (front && hover) s *= ZOOM;                  /* protagonisme en hover */
        const x = Rx * sin;
        const y = -Ry * cos;
        const back = cos < -0.1;
        c.style.transform =
          `translate(-50%,-50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s.toFixed(3)}) rotateY(${a.toFixed(1)}deg)`;
        let op = back ? 0 : 0.22 + 0.78 * Math.pow(depth, 3);
        if (hover && !front) op *= 0.6;                 /* les laterals cedeixen el pas */
        c.style.opacity = op.toFixed(3);
        c.style.zIndex = String(Math.round(depth * 100));
        c.style.pointerEvents = back ? 'none' : 'auto';
        c.classList.toggle('is-front', front);
      });
      if (counter) counter.textContent = (index + 1) + ' / ' + n;
    };

    const layout = () => { measure(); render(); };

    const goTo = i => {
      index = ((i % n) + n) % n;
      rot = index * step;
      ring.classList.add('is-snapping');
      render();
    };

    /* Arrossegar */
    let down = false, sx = 0, sr = 0, moved = 0;
    ring.addEventListener('pointerdown', e => {
      down = true; moved = 0; sx = e.clientX; sr = rot; hover = false;
      ring.classList.remove('is-snapping');
      ring.classList.add('is-dragging');
      ring.setPointerCapture(e.pointerId);
    });
    ring.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx; moved = Math.abs(dx);
      rot = sr - dx * 0.32;
      render();
    });
    const end = e => {
      if (!down) return;
      down = false;
      ring.classList.remove('is-dragging');
      try { ring.releasePointerCapture(e.pointerId); } catch (_) {}
      /* Toc sense arrossegar. Amb setPointerCapture el "click" no arriba a la
         targeta (va al contenidor), així que la busquem per coordenades. */
      if (e.type === 'pointerup' && moved <= 6) {
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const c = el && el.closest('.ring-card');
        if (c) { setTimeout(() => pick(c), 0); return; }
      }
      goTo(Math.round(rot / step));
    };
    /* Targeta lateral → al centre; frontal → lightbox */
    const pick = c => {
      const i = cards.indexOf(c);
      if (!c.classList.contains('is-front')) { goTo(i); return; }
      if (typeof window.openLightbox === 'function') window.openLightbox(i);
    };
    ring.addEventListener('pointerup', end);
    ring.addEventListener('pointercancel', end);

    /* Hover sobre la central: es fa gran i les veïnes s'aparten */
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fine) {
      const setHover = v => {
        if (down || hover === v) return;
        hover = v;
        ring.classList.add('is-snapping');
        render();
      };
      cards.forEach(c => {
        c.addEventListener('pointerenter', () => setHover(c.classList.contains('is-front')));
        c.addEventListener('pointerleave', () => setHover(false));
      });
      ring.addEventListener('pointerleave', () => setHover(false));
    }

    /* Teclat (Intro/espai): és l'únic click que ens arriba amb detail 0 */
    cards.forEach(c => c.addEventListener('click', e => { if (e.detail === 0) pick(c); }));

    /* Fletxes, teclat i roda horitzontal */
    if (root) {
      root.querySelectorAll('[data-ring-prev]').forEach(b => b.addEventListener('click', () => goTo(index - 1)));
      root.querySelectorAll('[data-ring-next]').forEach(b => b.addEventListener('click', () => goTo(index + 1)));
    }
    ring.setAttribute('tabindex', '0');
    ring.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
    });
    let wt = 0;
    ring.addEventListener('wheel', e => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
      if (!d) return;
      e.preventDefault();
      const now = Date.now();
      if (now - wt < 280) return;
      wt = now; goTo(index + (d > 0 ? 1 : -1));
    }, { passive: false });

    window.addEventListener('resize', layout, { passive: true });
    /* Les imatges poden canviar l'alçada del contenidor en carregar */
    window.addEventListener('load', layout);
    layout();
  });
}

/* ── Foto → vídeo en hover, amb so ──────────────────────
   El <video> no existeix fins que l'usuari hi passa per sobre.
   El so: els navegadors només deixen reproduir amb àudio si hi
   ha hagut un gest de l'usuari. Ho intentem; si ens ho bloquegen,
   caiem a silenciat i el botó de so s'il·lumina perquè un clic
   —que sí que és un gest— l'activi.                            */
function initHoverVideo() {
  document.querySelectorAll('[data-hover-video]').forEach(box => {
    const conn = navigator.connection || {};
    const slow = conn.saveData === true || /^(slow-)?2g$/.test(conn.effectiveType || '');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (slow || reduced) { box.classList.add('is-idle'); return; }

    const src = box.dataset.hoverVideo;
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const soundBtn = box.querySelector('.hover-video__sound');
    let video = null;
    let wantSound = true;   /* preferència de la sessió */

    const paint = () => box.classList.toggle('is-muted', !video || video.muted);

    const build = () => {
      if (video) return video;
      video = document.createElement('video');
      video.loop = true; video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.preload = 'auto';
      video.tabIndex = -1;
      video.setAttribute('aria-hidden', 'true');
      video.src = src;
      box.appendChild(video);
      return video;
    };

    const start = () => {
      const v = build();
      const show = () => box.classList.add('is-playing');
      if (v.readyState >= 2) show(); else v.addEventListener('canplay', show, { once: true });

      v.muted = !wantSound;
      paint();
      v.play().then(() => {
        box.classList.remove('is-blocked');
      }).catch(() => {
        /* bloquejat per la política d'autoplay: silenciem i avisem */
        v.muted = true;
        box.classList.add('is-blocked');
        paint();
        v.play().catch(() => {});
      });
    };

    const stop = () => {
      box.classList.remove('is-playing');
      if (video) video.pause();
    };

    if (soundBtn) {
      soundBtn.addEventListener('click', e => {
        e.stopPropagation(); e.preventDefault();
        const v = build();
        wantSound = !!v.muted;          /* el clic ÉS un gest: aquí el so sempre s'activa */
        v.muted = !wantSound;
        box.classList.remove('is-blocked');
        paint();
        if (!box.classList.contains('is-playing')) start();
        else v.play().catch(() => {});
      });
    }

    if (coarse) {
      /* Mòbil: no hi ha hover, així que el vídeo arrenca sol en
         entrar a pantalla i para en sortir-ne. El tap permet
         pausar-lo manualment si algú no el vol veure. */
      box.addEventListener('click', () => {
        box.classList.contains('is-playing') ? stop() : start();
      });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => {
          e.isIntersecting ? start() : stop();
        }, { threshold: 0.5 }).observe(box);
      }
    } else {
      box.addEventListener('pointerenter', start);
      box.addEventListener('pointerleave', stop);
      /* Si la secció surt de pantalla, para: bateria, dades i sorolls indesitjats */
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); }, { threshold: 0.05 }).observe(box);
      }
    }

    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    paint();
  });
}

/* ── Peça del collage que és vídeo (Fin de fiesta) ───────
   Reutilitza la lògica del hover-video: càrrega mandrosa,
   so amb gest, pausa en sortir. Compatible amb l'expansió
   del collage (creix igual que les altres peces).          */
function initCollageVideo() {
  document.querySelectorAll('.collage-video').forEach(box => {
    const conn = navigator.connection || {};
    const slow = conn.saveData === true || /^(slow-)?2g$/.test(conn.effectiveType || '');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const src = box.dataset.collageVideo;
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const soundBtn = box.querySelector('.collage-sound');
    let video = null, wantSound = true;

    const paint = () => box.classList.toggle('is-muted', !video || video.muted);

    const build = () => {
      if (video) return video;
      video = document.createElement('video');
      video.loop = true; video.playsInline = true;
      video.setAttribute('playsinline', ''); video.preload = 'auto';
      video.tabIndex = -1; video.setAttribute('aria-hidden', 'true');
      video.src = src;
      box.insertBefore(video, box.firstChild);
      return video;
    };

    const start = () => {
      if (slow || reduced) return;
      const v = build();
      const show = () => box.classList.add('is-playing');
      if (v.readyState >= 2) show(); else v.addEventListener('canplay', show, { once: true });
      v.muted = !wantSound; paint();
      v.play().then(() => box.classList.remove('is-blocked'))
              .catch(() => { v.muted = true; box.classList.add('is-blocked'); paint(); v.play().catch(() => {}); });
    };
    const stop = () => { box.classList.remove('is-playing'); if (video) video.pause(); };

    if (soundBtn) soundBtn.addEventListener('click', e => {
      e.stopPropagation(); e.preventDefault();
      const v = build();
      wantSound = !!v.muted; v.muted = !wantSound;
      box.classList.remove('is-blocked'); paint();
      if (!box.classList.contains('is-playing')) start(); else v.play().catch(() => {});
    });

    if (coarse) {
      /* Mòbil: arrenca sol en entrar a pantalla, para en sortir-ne;
         el tap permet pausar-lo manualment. */
      box.addEventListener('click', () => box.classList.contains('is-playing') ? stop() : start());
      if ('IntersectionObserver' in window)
        new IntersectionObserver(([e]) => { e.isIntersecting ? start() : stop(); }, { threshold: 0.5 }).observe(box);
    } else {
      box.addEventListener('pointerenter', start); box.addEventListener('pointerleave', stop);
      if ('IntersectionObserver' in window)
        new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); }, { threshold: 0.05 }).observe(box);
    }
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    paint();
  });
}

/* ── Vídeo ambiental sense so ────────────────────────────
   <div data-auto-video="ruta.mp4"><img …></div>
   La foto és la versió base. El vídeo només es descarrega quan
   el bloc entra en pantalla, i es pausa quan en surt. */
function initAutoVideo() {
  const conn = navigator.connection || {};
  const slow = conn.saveData === true || /^(slow-)?2g$/.test(conn.effectiveType || '');
  if (slow || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.querySelectorAll('[data-auto-video]').forEach(box => {
    let v = null;
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { if (v) v.pause(); return; }
      if (!v) {
        v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
        v.tabIndex = -1;
        v.addEventListener('playing', () => box.classList.add('is-playing'), { once: true });
        v.src = box.dataset.autoVideo;
        box.appendChild(v);
      }
      v.play().catch(() => {});
    }, { threshold: 0.25 }).observe(box);
  });
}

/* ── Música en directe (botó [data-musica]) ──────────────
   Els navegadors no deixen que soni res sense un clic. Un sol
   àudio, compartit per tots els botons: so gravat al
   nostre tablao. Un cop encesa, segueix baixant la pàgina i
   passant a una altra; calla si es canvia de pestanya. */
function initMusica() {
  const MEM = 'feb-musica';                        /* {on, t}: segueix sonant en canviar de pàgina */
  const mem = v => { try { return v ? sessionStorage.setItem(MEM, JSON.stringify(v)) : JSON.parse(sessionStorage.getItem(MEM) || '{}'); } catch (e) { return {}; } };
  const btns = [...document.querySelectorAll('[data-musica]')];
  const prev = mem();
  if (!btns.length && !prev.on) return;
  /* Botó fix: només surt quan la música sona i cap altre botó és a la vista. */
  const fix = document.createElement('button');
  fix.type = 'button'; fix.className = 'snd snd--fix';
  fix.innerHTML = '<i class="snd__eq" aria-hidden="true"><b></b><b></b><b></b></i><span data-i18n="snd.on"></span>';
  document.body.appendChild(fix);
  const tots = btns.concat(fix), vis = new Set();
  let au = null, on = false;
  const paint = () => {
    const t = i18n[localStorage.getItem('feb-lang') || 'es'] || i18n.es, k = on ? 'snd.off' : 'snd.on';
    tots.forEach(b => {
      const s = b.querySelector('[data-i18n]');
      b.classList.toggle('is-on', on);
      s.setAttribute('data-i18n', k); s.textContent = t[k];
    });
    fix.classList.toggle('is-vis', on && !vis.size);
  };
  const stop = () => { on = false; if (au) au.pause(); mem({ on: false }); paint(); };
  const play = desde => {
    if (!au) {
      au = new Audio('assets/audio/flamenco-en-directo.mp3'); au.loop = true; au.volume = .85;
      if (desde) au.currentTime = desde;
    }
    return au.play().then(() => { on = true; mem({ on: true, t: au.currentTime }); paint(); });
  };
  tots.forEach(b => b.addEventListener('click', () => on ? stop() : play().catch(stop)));
  document.addEventListener('visibilitychange', () => {
    if (!on) return;
    if (document.hidden) au.pause(); else au.play().catch(stop);
  });
  window.addEventListener('pagehide', () => { if (on) mem({ on: true, t: au.currentTime }); });
  /* Si s'obre un vídeo amb so propi (galeria), la música calla. */
  const calla = e => { const v = e.target; if (on && v.tagName === 'VIDEO' && !v.muted && !v.paused) stop(); };
  document.addEventListener('play', calla, true);
  document.addEventListener('volumechange', calla, true);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target));
      paint();
    }, { rootMargin: '-80px 0px 0px 0px' });   /* sota el menú no compta com a vist */
    btns.forEach(b => io.observe(b));
  }
  paint();
  if (prev.on) play(prev.t).catch(() => {});       /* si el navegador ho bloqueja, queda el botó */
}

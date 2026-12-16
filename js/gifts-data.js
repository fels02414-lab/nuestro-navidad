/* =====================================================================
   NUESTRO ADVIENTO  ·  ARCHIVO DE CONTENIDO
   ---------------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR para poner tus regalos.
   No toques js/app.js a menos que quieras cambiar el funcionamiento.

   1) CONFIGURACIÓN GENERAL  → objeto ADVIENTO_CONFIG (aquí abajo)
   2) LOS 24 REGALOS         → lista ADVIENTO_GIFTS (más abajo)

   CAMPOS DE CADA REGALO
   ---------------------
   dia         Número del día (1 a 24). No lo cambies.
   titulo      Título que verá al abrir el regalo.
   mensaje     Texto principal. Usa \n para saltos de línea.
   tipo        'texto' | 'imagen' | 'video' | 'enlace' | 'mixto'
               (indica qué recurso principal usa; informativo y para claridad)
   media       Ruta o URL del recurso principal:
                 - imagen: 'img/dia01.jpg'
                 - video:  'video/dia01.mp4'  o un enlace de YouTube/Vimeo
               Deja '' si no hay.
   mediaAlt    Texto alternativo de la imagen (descripción breve).
   habilitado  true  = el regalo funciona normalmente.
               false = el regalo queda bloqueado incluso en su fecha
                       (útil si aún no lo terminas de preparar).
   extras      Lista de bloques adicionales que se muestran debajo.
               Tipos de bloque disponibles:
                 { tipo: 'texto',  contenido: 'Un párrafo' }
                 { tipo: 'imagen', src: 'img/foto.jpg', alt: 'descripción' }
                 { tipo: 'video',  src: 'video/clip.mp4' }
                 { tipo: 'enlace', texto: 'Abrir mi sorpresa', url: 'https://...' }
                 { tipo: 'boton',  texto: 'Pulsa aquí', accion: 'corazones' }
                 { tipo: 'boton',  texto: 'Ir al enlace', accion: 'enlace', url: 'https://...' }
                 { tipo: 'disco',  src: 'audio/cancion.mp3', portada: 'img/portada.jpg',
                                   titulo: 'Nombre de la canción', artista: 'Artista' }
                   → disco de vinilo que gira mientras suena la canción.
                     Solo 'src' es obligatorio; portada, titulo y artista son opcionales.

   Si un regalo no tiene título, mensaje, media ni extras, se mostrará
   un marcador vacío (nada inventado).
   ===================================================================== */

/* ---------------------------------------------------------------------
   1) CONFIGURACIÓN GENERAL
   --------------------------------------------------------------------- */
window.ADVIENTO_CONFIG = {

  /* Año del calendario. null = usa el año actual del dispositivo. */
  anio: null,

  /* Música opcional: ruta a tu propio archivo (por ejemplo 'audio/musica.mp3').
     Si lo dejas '' se usa una melodía navideña simple generada por el navegador.
     Nunca se reproduce sola: solo al pulsar el botón de música. */
  musica: '',

  /* MENSAJE ESPECIAL AL COMPLETAR LOS 24 DÍAS */
  mensajeFinal: {
    titulo:  '',          // ← escribe aquí el título final
    mensaje: ''           // ← escribe aquí tu mensaje final (\n = salto de línea)
  },

  /* SOLO PARA PROBAR: simula una fecha con formato 'AAAA-MM-DD'
     (ejemplo: '2026-12-10'). Mientras esté activa, el progreso se guarda
     aparte del real. DÉJALO EN null cuando se lo entregues. */
  fechaDePrueba: null
};

/* ---------------------------------------------------------------------
   2) LOS 24 REGALOS  ← EDITA AQUÍ
   --------------------------------------------------------------------- */
window.ADVIENTO_GIFTS = [

  /* ── DÍA 1 ── */
  { dia: 1,  titulo: 'Lo mejor que me ha pasado eres tú.', mensaje: '', tipo: 'imagen', media: 'img/IMG_20261002_234507_784.jpg', mediaAlt: 'el amor de mi vida', habilitado: true, extras: [] },

  /* ── DÍA 2 ── */
  { dia: 2,  titulo: 'Mil canciones que me recuerdan a tú.', mensaje: 'Todo se ha vuelto mucho más bonito desde que llegaste a mi vida', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [
    { tipo: 'disco', src: 'audio/SanLucas.mp3', portada: 'img/SanLucas.jpg',
      titulo: 'San Lucas', artista: 'Kevin Kaarl' }
  ] },

  /* ── DÍA 3 ── */
  { dia: 3,  titulo: 'Táctica y estrategia', mensaje: 'Mi táctica es mirarte\naprender como sos\nquererte como sos\nmi táctica es hablarte\ny escucharte\nconstruir con palabras\nun puente indestructible\n\nmi táctica es\nquedarme en tu recuerdo\nno sé cómo ni sé\ncon qué pretexto\npero quedarme en vos\n\nmi táctica es\nser franco\ny saber que sos franca\ny que no nos vendamos\nsimulacros\npara que entre los dos\nno haya telón\nni abismos\n\nmi estrategia es\nen cambio\nmás profunda y más\nsimple\n\nmi estrategia es\nque un día cualquiera\nno sé cómo ni sé\ncon qué pretexto\npor fin me necesites.', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 4 ── */
  { dia: 4,  titulo: '', mensaje: 'Tú y yo por siempre y para siempre.', tipo: 'imagen', media: 'img/Dibujo1.jpg', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 5 ── */
  { dia: 5,  titulo: 'La Loquera feat. Charles Ans & Neto Peña', mensaje: 'El cielo azulado, tu pelo de lado\nQuizá por pura suerte fue que combinamos\nEstoy relajado, me traes todo mareado\nMi abuela me dijo que me vio enculado\nEstás como pa mi, sabes\nY yo estoy pa gustarte\nO pa escribirte canciones, no darte lecciones\nQuizás para amarteHoy disfruto este instante\nHoy me siento elegante\nY por ti pongo las manos al fuego\nA la mierda el ego yo vine a quemarme. \n <3', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 6 ── */
  { dia: 6,  titulo: '', mensaje: 'No te puedo decir lo mucho que te amo pero sí hay quienes lo pueden explicar un poco.  ', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [{ tipo: 'disco', src: 'audio/Te quiero tanto.mp3', portada: 'img/te quiero tanto.jpg',
      titulo: 'Te quiero tanto', artista: 'Kevin Kaarl' }] },

  /* ── DÍA 7 ── */
  { dia: 7,  titulo: 'Ojalá.', mensaje: 'Eres ese refugio donde puedo descansar \n la paz que me sana cuando ya no puedo más\n si te duele el alma y la vida es gris\n recuerda que aquí siempre para ti.\n Eres... la luz que me guia cuando pierdo el camino\n el látido constante que da sentido a lo vivido.\n Si alguna vez la tristeza te toca sin avisar\n aqui estaré amandóte sin parar', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [{ tipo: 'video',  src: 'video/VID_20260715_214233_329.mp4' }] },

  /* ── DÍA 8 ── */
  { dia: 8,  titulo: 'El Chocolate', mensaje: 'Ni el más rico \n chocolate se compara \n con el sabor de tus besos \n Ni el más lindo chocolate, \n con el color de tus ojos\n  que combinan con tu pelo.', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 9 ── */
  { dia: 9,  titulo: '', mensaje: 'Nunca dudes de mi amor.', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [{tipo: 'disco', src: 'audio/Gone.mp3', portada: 'img/Gone.jpg',
      titulo: 'San Lucas', artista: 'Kevin Kaarl'}] },

  /* ── DÍA 10 ── */
  { dia: 10, titulo: 'Amor mío, mi amor, amor hallado', mensaje: 'Amor mío, mi amor, amor hallado\nde pronto en la ostra de la muerte. \nQuiero comer contigo, estar, amar contigo,\nquiero tocarte, verte.\nMe lo digo, lo dicen en mi cuerpo\nlos hilos de mi sangre acostumbrada,\nlo dice este dolor y mis zapatos\ny mi boca y mi almohada.\nTe quiero, amor, amor absurdamente,\ntontamente, perdido, iluminado,\nsoñando rosas e inventando estrellas\ny diciéndote adiós yendo a tu lado.\nTe quiero desde el poste de la esquina,\ndesde la alfombra de ese cuarto a solas,\nen las sábanas tibias de tu cuerpo\ndonde se duerme un agua de amapolas.\nCabellera del aire desvelado,\nrío de noche, platanar oscuro,\ncolmena ciega, amor desenterrado,\n voy a seguir tus pasos hacia arriba,\nde tus pies a tu muslo y tu costado.\n -Jaime Sabines.', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 11 ── */
  { dia: 11, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 12 ── */
  { dia: 12, titulo: 'Staring', mensaje: 'Alright now, are you on my side\nHow I’ve got a secret to tell you\nCause I know that you havent heard\nBut what if I told you just how much I need you\nI ve got some news to tell you\nDo you need me too?You got me staring like a fool, yeah I know you want me too\nWhen you look back at me, ah girl I know you get me\nMy eyes and your eyes, the sunlight, it’s alright\nYeah how could I look right past ya, you got me staring at ya\n-Tipling rock', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 13 ── */
  { dia: 13, titulo: '', mensaje: 'Cuando estoy contigo el mundo se siente menos pesado, deja de pesar todo lo que siento, siento que todo va a salir bien contigo y que nunca va a faltar amor entre nosotros. Te amodoro', tipo: 'imagen', media: 'img/IMG_20260715_224230_170.jpg', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 14 ── */
  { dia: 14, titulo: '', mensaje: 'Te amo. \n Uan folr para otar folr', tipo: 'imagen', media: 'img/Langosta.png', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 15 ── */
  { dia: 20, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 16 ── */
  { dia: 16, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 17 ── */
  { dia: 17, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 18 ── */
  { dia: 18, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 19 ── */
  { dia: 19, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 20 ── */
  { dia: 15, titulo: '', mensaje: 'Tantas canciones, tanto amor que yo siento por ti', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [{ tipo: 'disco', src: 'audio/Carencias de cordura.mp3', portada: 'img/111.jpg',
      titulo: 'Carencias de cordura', artista: 'Milo J' }] },

  /* ── DÍA 21 ── */
  { dia: 21, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 22 ── */
  { dia: 22, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 23 ── */
  { dia: 23, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] },

  /* ── DÍA 24 ── */
  { dia: 24, titulo: '', mensaje: '', tipo: 'texto', media: '', mediaAlt: '', habilitado: true, extras: [] }

];

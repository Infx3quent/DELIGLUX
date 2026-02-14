//© Zero - Código libre no comercial


// Cargar el SVG y animar los corazones
fetch('Img/treelove.svg')
  .then(res => res.text())
  .then(svgText => {
    const container = document.getElementById('tree-container');
    container.innerHTML = svgText;
    const svg = container.querySelector('svg');
    if (!svg) return;

    // Animación de "dibujo" para todos los paths
    const allPaths = Array.from(svg.querySelectorAll('path'));
    allPaths.forEach(path => {
      path.style.stroke = '#222';
      path.style.strokeWidth = '2.5';
      path.style.fillOpacity = '0';
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = 'none';
    });

    // Forzar reflow y luego animar
    setTimeout(() => {
      allPaths.forEach((path, i) => {
        path.style.transition = `stroke-dashoffset 1.2s cubic-bezier(.77,0,.18,1) ${i * 0.08}s, fill-opacity 0.5s ${0.9 + i * 0.08}s`;
        path.style.strokeDashoffset = 0;
        setTimeout(() => {
          path.style.fillOpacity = '1';
          path.style.stroke = '';
          path.style.strokeWidth = '';
        }, 1200 + i * 80);
      });

      // Después de la animación de dibujo, mueve y agranda el SVG
      const totalDuration = 1200 + (allPaths.length - 1) * 80 + 500;
      setTimeout(() => {
        svg.classList.add('move-and-scale');
        // Mostrar texto con efecto typing
        setTimeout(() => {
          showDedicationText();
          // Mostrar petalos flotando
          startFloatingObjects();
          // Mostrar cuenta regresiva
          showCountdown();
          // Iniciar música de fondo
          playBackgroundMusic();
        }, 1200); //Tiempo para agrandar el SVG
      }, totalDuration);
    }, 50);

    // Selecciona los corazones (formas rojas)
    const heartPaths = allPaths.filter(el => {
      const style = el.getAttribute('style') || '';
      return style.includes('#FC6F58') || style.includes('#C1321F');
    });
    heartPaths.forEach(path => {
      path.classList.add('animated-heart');
    });
  });

// Efecto máquina de escribir para el texto de dedicatoria (seguidores)
function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function showDedicationText() { //seguidores
  window.scrollTo({
  top: document.body.scrollHeight,
  behavior: "smooth"
});
  let text = getURLParam('text');
  if (!text) {
    text = `Para el amor de mi vida:\n\nOlaaaa, bueno es la primera vez que me pongo a hacer esto sabes, es algo fácil y difícil a la vez, supongo que es porque realmente te aprecio y amo con toda mi alma, y bueno sabes solo es como que quiero agradecerte por todo este tiempo a tu lado, y por hacerme un espacio en tu vida gracias por estas citas, por los abrazos, por tus sonrisas, los momentos compartidos, por los días que te acompañe a comprar cosas, pero sobre todo, REALMENTE GRACIAS POR ESCUCHARME, enserio gracias a ti ya encontré la plenitud en Cristo, te lo digo porque fuiste mi motivación para poder ponerme las pilas para poder decir voy a ser un mejor hombre del que ya soy, porque enserio que desde que te vi me enamoraste a primera vista y dije waooooooo que hermosa es, acaso hay alguien mas bonita que ella. La realidad es que tu belleza e incomparable para mi no solo son tus ojos, o tus uñas, o tus dedos, ósea en ti hay mucha belleza física, y te diría ósea: VLO ME ENCANTAS, me encanta tu forma de vestir, de ser, como cuando haces tus grititos, tus caritas, como cuentas las cosas con detalle, me gusta tu sonrisa, como se marca cuando te ries, como cuentas todo con tanta emoción, aveces siento que hasta yo me emociono con lo que te pasa, y es como que wao, me dejas con mucho que aprender, somos diferentes por eso y me gusta que no seas común, me encanta que contigo, contigo ósea muchas cosas nuevas en mi vida he descubierto, siempre te quise alagar de todo de ti sea física o sentimental emocional, ósea tu pues, sabes tienes muchas cosas uffffffff, ósea es como que dices wao que chevre es como puede ser tan cool y es como que nose mira no quiero sonar morboso pero enserio me encantas en todo sentido, y quiero decírtelo ahora sabes voy a decírtelo xddddddddd, ush esque xd, bueno, si de gustarme tu fuera, pues me gusta tu pelo, enserio siento que es largo, y siento que es muy como que frágil sabes, el echo que sea muy finito, le da ternura a ti y es como que xdddd, tmb ese poto que te haces ósea xd no es por ser malo, esque enserio me gusta, es muy bonito da con vos, tu frente es muy bonita en el sentido de que ósea es perfecta para tu cara sabes, ósea no es ni grande ni pequeña, almenos eso creo, vlo y ósea tu carita es tan finita tmb que lit cuando te ries te emocionas lit ósea todo se ve reflejado, enserio amo eso de ver como tus cachetes se doblan o como tu frente tmb se arruga ósea que hermosoooooooo, y bueno ayer nomas me puse a mirar mas tus orejas, aunque en la amanecida si las vi, como que nose, son bien tiernas sabes ósea son bien pequeñitas y es como aaaaaaaaaaaaaaaa que tierno que moso, no ósea me mata, y ósea es como que da con como eres, ósea siempre te vi tan tiernita desde el retiro, pero desde que salimos cambio todo y era como que fuaaaaaaaaa me enamoro mas y es como que aaaaaaaaaa nose vlo estoy locaso, bueno tus cachetes ni hablar son muy grandes muy brillosos, y es como que waaaaa y tmb tu lunar que tienes arriba de tu cachete, esta si me ganaste frio me agarre yo solo xd si mal no recuerdo tapal ojo izquierdo no? Si me equivoque no te enojei ps, ya bueno emm tus labios, son muy hermosos, no te voy a negar que si me dan ganas de besarte aveces pero solo digo nono todo a su tiempo y ya xddddd, me recuerdo que una vez en el carro casi, fue tan cerca, dea como exageraba xdddddddddddddd, lit fueron como 30 cm, ya bueno estem y ósea bueno sabes tu mandíbula es bien marcada ps ósea esa forma ovalada que tiene fuaaaaaaaa, y tipo tu cuello, en nuestra primera cita, ósea wao es como que nose sabes mientras mas te veía, mas enamoraba por eso, siento que me obsesione lit, porque ósea me gusta tu cuello, pero ósea nose porque, no se si es porque es como largo o que algo asi como de que muy marcado, pero la cosa esque tu cuello todo ke ver enserio xddddd, tus hombros, tmb we, y tipo xdddddddd cuando dijiste que tenias hombros de chambeador era muy chistoso como lo dijiste xdddddddddd, como vas a decir eso xddddddddddddd, pero ósea, a mi me gusta tus hombritos enserio y ósea tus brazos, sabes siento que no hay desproporción de grasita o piel o como se le diga, siento como que tu forma es muy simétrica y bueno tu torso mira no me funes pero tienes bonitos pechos, llamame loco, ósea eso si no vi con detalle OJO, pero ósea no sabes que mejor no digo nada son cosas mias xdddddddddddd, ya bueno vlo tu cintura es un plus a tu aesthetiksismo, lit cintura de katteyes 100% en la vida real, y de echo sabes siento que concuerdas mucho con katteyes porque ósea mide lo mismo casi, su pelo comparado con el tuyo siento que con una planchadora obtendrían el mismo volumen creo encima que tienen el mismo tipo de pelo, ya ósea es que se parecen lit hasta los hombritos los brazos la cara oye si, xdddddd, si se parecen, pero claro ósea tu le ganas de eso no cabe duda ella es zzz sin ofender, xddddd que tiraba, bueno tus caderas de señorita modelo que hace cat walk, lit siento que rompes escenarios con tu scaderas y tus muslos anchos y es como que que ósea mantienen proporción sabes siempre te quise decir que tus piernas son bien hermosa y chevres, pero ósea yo siento que si ósea vlo, cuando te vi con los acampanados me di cuenta enserio y se veían muy uffff nose me enamore, y era como que fuaaaaaa, bueno tus pantorillas, nunca las vi, aunque si en una foto me acuerdo y bueno nose porque no te guste la forma pero ami si enserio, de echo tmb me acuerdo que yo tmb tenia ese complejo porque me miraba y veía mis piernas de pollo lit y xdddddd esas si eran piernas de pollo, pero luego vi que todo tenían igual, a excepción de los gordito, esos si lit las tenían grandes xdddddddddddd, pero ósea me acostumbre, sabes por eso te digo siento que solo miras unas partes de tu cuerpo y no todo, si hasta tus piecitos son bien pequeñitos y tiernos we, esa ves que me enviaste tus pies con tus medias xddddddddddd lit que lindoooooooooooo xddddddd y bueno ósea tus dedos de las manos me gustan son frías, luego tibias, luego como que su textura es lisa, pero ala vez como aspera sabes dependiendo donde agarres, y es como que tus deditos son bien hermosos me gustan porque aparte de tienes manitas de michi ósea, cuando te estirabas en la amanecida con tus manitas tus uñas y tus dedos asi todo de diva empoderada y era como que que cool y ósea lit tdo chevre pe, y bueno me faltan mencionar mas cosas físicas pero luego me vas a denunciar oo decir que soy muy fijon y nononono, y bueno ósea no todo es físico, el echo de que tu cuerpo se me haga lindo, es en laa forma en que te mueves te expresas sientes hablas dices, porque ósea cuando hablas se mueven tus manos, tus ojos tus cachtes ósea todo entiendes es como que tus cualidades que tienes hacen que todo tu cuerpo se me haga lindo, y por eso te veo con tanta emoción, y si te dejo de ver es porque tmb me intereso lo que me contabas y me imagino el escenario en primer apersona xddddddddd, no se we tienes muchas cosas ue contar que siento que yo soy la pasiva y tu la activa, en el buen sentido sabes xddddddddddd,hay no puede ser escribiendo esto me estoy riendo solo noma, y bueno por ultimo y ya para finalizar enserio estoy agradecido en como eres, nunca has sido difícil de amar, y nunca lo será, y comprendo muchas cosas se que amar requiere, sacrificio, esfuerzo, tiempo, pero ósea nada de eso me importa , creo que si sigo a Cristo y tu tmb lo sigues todo eso nos va sobrar, y solo estoy trabajando en mi primero para ser el mejor hombre de este mundo para ti, y que nos envidien que envidien, nuestra relación, presumir al gente que estas conmigo, hacerlo publico al mundo, y te amo con todo mi corazón y alma, y solo quiero honrarte, porque lo que hiciste en mi ha sido mas que cambiar, siento que he renovado todo, y ahora solo quiero acompañarte en que no te sientas sola, ni mal ni vacia, y quiero entregárselo todo a Dios porque enserio creo y tengo esa convicción que eso es lo único que te esta faltando para que no te sientas vacia, te lo juro, porque en este campamento al que fui, he recibido al Espiritu Santo en carne y hueso, y claro el camino la verdd y la vida esta en crsito, pero quien esta en este mundo es el espíritu santo, el alma, y déjame decirte algo cierto, EL ESPIRITU SANTO ES UNA PERSONA, Y AUNQUE NO LO CREAS ESTA A TU LADO PERO NO TE DAS CUENTA. TE AMO CON TODO MI ALMA SER Y CORAZON LUCIANA MI AMOR..`;  } else {
    text = decodeURIComponent(text).replace(/\\n/g, '\n');
  }
  const container = document.getElementById('dedication-text');
  container.classList.add('typing');
  let i = 0;
  function type() {
    if (i <= text.length) {
      container.textContent = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 2] === '\n' ? 350 : 45);
    } else {
      // Al terminar el typing, mostrar la firma animada
      setTimeout(showSignature, 600);
    }
  }
  type();
}

// Firma manuscrita animada
function showSignature() {
  // Cambia para buscar la firma dentro del contenedor de dedicatoria
  const dedication = document.getElementById('dedication-text');
  let signature = dedication.querySelector('#signature');
  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }
  let firma = getURLParam('firma');
  signature.textContent = firma ? decodeURIComponent(firma) : "Con amor, George Frederick Sandoval Charca Alias Ekko y tu mi Jinx";
  signature.classList.add('visible');
}



// Controlador de objetos flotantes
function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  let count = 0;
  function spawn() {
    let el = document.createElement('div');
    el.className = 'floating-petal';
    // Posición inicial
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    el.style.opacity = 0.7 + Math.random() * 0.3;
    container.appendChild(el);

    // Animación flotante
    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;
    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh) scale(${0.8 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = 0.2;
    }, 30);

    // Eliminar después de animar
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, duration + 2000);

    // Generar más objetos
    if (count++ < 32) setTimeout(spawn, 350 + Math.random() * 500);
    else setTimeout(spawn, 1200 + Math.random() * 1200);
  }
  spawn();
}

// Cuenta regresiva o fecha especial
function showCountdown() {
  const container = document.getElementById('countdown');
  let startParam = getURLParam('start');
  let eventParam = getURLParam('event');
  let startDate = startParam ? new Date(startParam + 'T00:00:00') : new Date('2026-02-06T00:00:00'); 
  let eventDate = eventParam ? new Date(eventParam + 'T00:00:00') : new Date('2027-02-06T00:00:00');

  function update() {
    const now = new Date();
    let diff = now - startDate;
    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let eventDiff = eventDate - now;
    let eventDays = Math.max(0, Math.floor(eventDiff / (1000 * 60 * 60 * 24)));
    let eventHours = Math.max(0, Math.floor((eventDiff / (1000 * 60 * 60)) % 24));
    let eventMinutes = Math.max(0, Math.floor((eventDiff / (1000 * 60)) % 60));
    let eventSeconds = Math.max(0, Math.floor((eventDiff / 1000) % 60));

    container.innerHTML =
      `Llevamos juntos: <b>${days}</b> días<br>` +
      `Nuestro aniversario: <b>${eventDays}d ${eventHours}h ${eventMinutes}m ${eventSeconds}s</b>`;
    container.classList.add('visible');
  }
  update();
  setInterval(update, 1000);
}

// --- Música de fondo ---
function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  // --- Opción archivo local por parámetro 'musica' ---
  let musicaParam = getURLParam('musica');
  if (musicaParam) {
    // Decodifica y previene rutas maliciosas
    musicaParam = decodeURIComponent(musicaParam).replace(/[^\w\d .\-]/g, '');
    audio.src = 'Music/' + musicaParam;
  }

  // --- Opción YouTube (solo mensaje de ayuda) ---
  let youtubeParam = getURLParam('youtube');
  if (youtubeParam) {
    // Muestra mensaje de ayuda para descargar el audio
    let helpMsg = document.getElementById('yt-help-msg');
    if (!helpMsg) {
      helpMsg = document.createElement('div');
      helpMsg.id = 'yt-help-msg';
      helpMsg.style.position = 'fixed';
      helpMsg.style.right = '18px';
      helpMsg.style.bottom = '180px';
      helpMsg.style.background = 'rgba(255,255,255,0.95)';
      helpMsg.style.color = '#e60026';
      helpMsg.style.padding = '10px 16px';
      helpMsg.style.borderRadius = '12px';
      helpMsg.style.boxShadow = '0 2px 8px #e6002633';
      helpMsg.style.fontSize = '1.05em';
      helpMsg.style.zIndex = 100;
      helpMsg.innerHTML = 'Para usar música de YouTube, descarga el audio (por ejemplo, usando y2mate, 4K Video Downloader, etc.), colócalo en la carpeta <b>Music</b> y usa la URL así:<br><br><code>?musica=nombre.mp3</code>';
      document.body.appendChild(helpMsg);
      setTimeout(() => { if(helpMsg) helpMsg.remove(); }, 15000);
    }
  }

  let btn = document.getElementById('music-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'music-btn';
    btn.textContent = '🔊 Música';
    btn.style.position = 'fixed';
    btn.style.bottom = '18px';
    btn.style.right = '18px';
    btn.style.zIndex = 99;
    btn.style.background = 'rgba(255,255,255,0.85)';
    btn.style.border = 'none';
    btn.style.borderRadius = '24px';
    btn.style.padding = '10px 18px';
    btn.style.fontSize = '1.1em';
    btn.style.cursor = 'pointer';
    document.body.appendChild(btn);
  }
  audio.volume = 0.7;
  audio.loop = true;
  // Intentar reproducir inmediatamente
  audio.play().then(() => {
    btn.textContent = '🔊 Música';
  }).catch(() => {
    // Si falla el autoplay, esperar click en el botón
    btn.textContent = '▶️ Música';
  });
  btn.onclick = () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = '🔊 Música';
    } else {
      audio.pause();
      btn.textContent = '🔈 Música';
    }
  };
}

// Intentar reproducir la música lo antes posible (al cargar la página)
window.addEventListener('DOMContentLoaded', () => {
  playBackgroundMusic();
});

import { post, toast } from './modules/comun.js';

// Reto Tabata: marca los días hechos. El avance vive SOLO en el servidor (curso_progreso).
(function () {
  const raiz = document.querySelector('#tabata');
  if (!raiz) return;

  const CURSO = raiz.dataset.curso;
  const casillas = [...raiz.querySelectorAll('input[type="checkbox"]')];
  const stats = raiz.querySelector('#tabata-stats');
  const barra = raiz.querySelector('#tabata-barra');
  const btnReiniciar = raiz.querySelector('#tabata-reiniciar');
  let pendientes = 0; // guardados en curso
  let cambios = 0; // para descartar lecturas anteriores al último cambio

  // Horario: marca hoy (reloj de este equipo) y el día elegido.
  // Elegido: el que se tocó (?dia=); si no, hoy; si no, el primero de este reto.
  const dias = [...raiz.querySelectorAll('[data-semana]')];
  const deEsteReto = dias.filter((d) => d.pathname === `/${CURSO}`);
  const hoy = dias.find((d) => +d.dataset.semana === new Date().getDay());
  const pedido = new URLSearchParams(location.search).get('dia');
  const elegido = deEsteReto.find((d) => d.dataset.semana === pedido)
    || deEsteReto.find((d) => d === hoy)
    || deEsteReto[0];
  hoy?.classList.add('hoy');
  if (elegido) {
    elegido.classList.add('activo');
    elegido.setAttribute('aria-current', 'page');
  }

  function pintar() {
    const hechos = casillas.filter((c) => c.checked).length;
    const siguiente = casillas.find((c) => !c.checked);
    barra.value = hechos;
    stats.textContent = `${hechos} de ${casillas.length} días · ` +
      (siguiente ? `te toca el día ${siguiente.value}` : '¡reto completo!');
    casillas.forEach((c) => {
      const tarjeta = c.closest('.tabata-dia');
      tarjeta.classList.toggle('hecho', c.checked);
      tarjeta.classList.toggle('siguiente', c === siguiente);
    });
  }

  async function cargar() {
    if (pendientes) return;
    const antes = cambios;
    try {
      const r = await fetch(`/api/curso/progreso?curso=${CURSO}&_=${Date.now()}`, { cache: 'no-store' });
      const json = await r.json();
      if (!r.ok || !Array.isArray(json.clases)) throw new Error('respuesta');
      if (antes !== cambios) return;
      const hechos = new Set(json.clases);
      casillas.forEach((c) => { c.checked = hechos.has(+c.value); c.disabled = false; });
      btnReiniciar.disabled = false;
      pintar();
    } catch (e) {
      toast('No se pudo cargar tu avance del servidor.', true);
    }
  }

  // Envía un cambio; si no llega al servidor, deshace lo que se ve en pantalla
  async function guardar(url, datos, deshacer) {
    pendientes++;
    cambios++;
    pintar();
    const r = await post(url, datos).catch(() => ({ ok: false }));
    pendientes--;
    if (!r.ok) {
      deshacer();
      pintar();
      toast('No se guardó en el servidor. Revisa tu conexión.', true);
    }
  }

  raiz.addEventListener('change', (e) => {
    const c = e.target;
    if (c.type !== 'checkbox') return;
    guardar('/api/curso/clase', { curso: CURSO, clase: c.value, vista: c.checked ? '1' : '0' },
      () => { c.checked = !c.checked; });
  });

  // Reiniciar pide una segunda pulsación para confirmar
  let temporizador;
  const desarmar = () => {
    clearTimeout(temporizador);
    btnReiniciar.textContent = 'Reiniciar';
    delete btnReiniciar.dataset.armado;
  };
  btnReiniciar.addEventListener('click', () => {
    if (!btnReiniciar.dataset.armado) {
      btnReiniciar.dataset.armado = '1';
      btnReiniciar.textContent = '¿Seguro? Toca otra vez';
      temporizador = setTimeout(desarmar, 3000);
      return;
    }
    desarmar();
    const antes = casillas.map((c) => c.checked);
    casillas.forEach((c) => { c.checked = false; });
    guardar('/api/curso/reiniciar', { curso: CURSO },
      () => casillas.forEach((c, i) => { c.checked = antes[i]; }));
  });

  // El video se reproduce en una ventana encima de la página
  const visor = raiz.querySelector('#tabata-video');
  const marco = visor.querySelector('.tabata-video-marco');

  raiz.addEventListener('click', (e) => {
    const enlace = e.target.closest('a[data-video]');
    // Con Ctrl, Cmd o Shift se respeta abrir en otra pestaña
    if (!enlace || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    // Deja marcada la tarjeta del video elegido, también después de cerrarlo
    raiz.querySelector('.seleccionado')?.classList.remove('seleccionado');
    (enlace.closest('.tabata-dia') || enlace).classList.add('seleccionado');
    const video = document.createElement('iframe');
    video.src = `https://www.youtube-nocookie.com/embed/${enlace.dataset.video}?autoplay=1&rel=0`;
    video.title = enlace.dataset.titulo;
    video.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    video.allowFullscreen = true;
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    marco.replaceChildren(video);
    visor.querySelector('h3').textContent = enlace.dataset.titulo;
    visor.querySelector('.tabata-video-youtube').href = enlace.href;
    visor.showModal();
  });

  visor.addEventListener('click', (e) => {
    // Botón Cerrar o clic en el fondo oscuro
    if (e.target === visor || e.target.closest('[data-cerrar]')) visor.close();
  });
  // Quitar el iframe detiene el video (también al cerrar con Esc)
  visor.addEventListener('close', () => marco.replaceChildren());

  // Al volver a la pestaña se relee, por si marcaste desde otro equipo
  document.addEventListener('visibilitychange', () => { if (!document.hidden) cargar(); });
  cargar();
})();

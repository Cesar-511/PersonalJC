import { post, toast } from './modules/comun.js';
import { CURSO_CLAVE, CURSO_SECCIONES } from './modules/curso-datos.js';

// Seguimiento del curso: marca clases vistas y calcula el avance.
// El avance vive SOLO en el servidor (tabla curso_progreso). localStorage guarda solo la vista elegida.
(function () {
  const app = document.querySelector('#curso-app');
  if (!app) return;

  const elStats = document.querySelector('#curso-stats');
  const elBarra = document.querySelector('#curso-barra');
  const elRelleno = document.querySelector('#curso-relleno');
  const btnReiniciar = document.querySelector('#curso-reiniciar');
  const botonesVista = document.querySelectorAll('[data-vista]');
  const tip = document.querySelector('#curso-tip');

  const LLAVE_VISTA = `${CURSO_CLAVE}-vista`;

  let hechas = new Set();
  // Calificación de cada clase: 1 rojo, 2 amarillo, 3 verde. Cada color se guarda como otro "curso",
  // así usa la misma tabla y API sin cambiar la base de datos.
  const NIVELES = { 1: 'No entendí', 2: 'Más o menos', 3: 'Entendido' };
  const claveNivel = (nivel) => `${CURSO_CLAVE}_nivel${nivel}`;
  const niveles = new Map(); // clase -> nivel
  const guardando = new Set();
  let filtro = 0;
  // «Me servirá a futuro» es aparte del color: una clase puede tener los dos
  const CLAVE_FUTURO = `${CURSO_CLAVE}_futuro`;
  const futuro = new Set();
  let ultima = 0; // última clase marcada (viene del servidor, igual en todos los dispositivos)
  let vista = 'lista';
  try {
    vista = localStorage.getItem(LLAVE_VISTA) || 'lista';
  } catch (e) { /* sin almacenamiento: se trabaja en memoria */ }
  if (vista !== 'compacta') vista = 'lista';

  const clases = CURSO_SECCIONES.flatMap((s) => s.clases);
  const segundos = (d) => { const [m, s] = d.split(':'); return +m * 60 + +s; };
  const total = clases.reduce((a, c) => a + segundos(c[2]), 0);
  const fmt = (t) => {
    const h = Math.floor(t / 3600);
    const m = Math.round((t % 3600) / 60);
    return h ? `${h} h ${String(m).padStart(2, '0')} min` : `${m} min`;
  };

  // Al abrir o recargar la página se lee el avance del servidor (sin caché)
  async function leer(curso) {
    const r = await fetch(`/api/curso/progreso?curso=${encodeURIComponent(curso)}&_=${Date.now()}`, { cache: 'no-store' });
    const json = await r.json();
    if (!r.ok || !Array.isArray(json.clases)) throw new Error('respuesta');
    return json;
  }

  async function cargarDelServidor() {
    try {
      const [json, guardadas, ...porNivel] = await Promise.all(
        [CURSO_CLAVE, CLAVE_FUTURO, claveNivel(1), claveNivel(2), claveNivel(3)].map(leer),
      );
      futuro.clear();
      guardadas.clases.forEach((n) => futuro.add(n));
      niveles.clear();
      porNivel.forEach((j, i) => j.clases.forEach((n) => niveles.set(n, i + 1)));
      hechas = new Set(json.clases);
      ultima = hechas.has(+json.ultima) ? +json.ultima : 0;
      render();
      irALaUltima();
    } catch (e) {
      toast('No se pudo cargar tu avance del servidor.', true);
    }
  }

  // Lleva la pantalla a la última clase marcada (solo al abrir o recargar la página)
  function irALaUltima() {
    if (!ultima) return;
    const destino = app.querySelector(`label[data-n="${ultima}"]`);
    if (!destino) return;
    // Espera a que el navegador termine de acomodar la página antes de desplazarse
    requestAnimationFrame(() => destino.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  }

  function el(etiqueta, clase, texto) {
    const e = document.createElement(etiqueta);
    if (clase) e.className = clase;
    if (texto != null) e.textContent = texto;
    return e;
  }

  function clase([n, titulo, duracion], tipo) {
    const label = el('label', tipo === 'chip' ? 'curso-chip' : 'curso-clase');
    label.dataset.n = n;
    if (tipo === 'chip') label.dataset.tip = `${n}. ${titulo}`;

    const cb = el('input');
    cb.type = 'checkbox';
    cb.checked = hechas.has(n);
    cb.dataset.n = n;

    label.append(cb, el('span', 'curso-num', n));
    if (tipo === 'chip') {
      label.append(el('span', 'curso-dur', duracion));
    } else {
      label.append(el('span', 'curso-titulo', titulo), el('span', 'curso-dur', duracion));
    }
    const caja = el('span', 'curso-niveles');
    Object.entries(NIVELES).forEach(([nivel, nombre]) => {
      const b = el('button', `curso-nivel n${nivel}`);
      b.type = 'button';
      b.dataset.n = n;
      b.dataset.nivel = nivel;
      b.title = nombre;
      b.setAttribute('aria-label', `Clase ${n}: ${nombre}`);
      caja.append(b);
    });
    const estrella = el('button', 'curso-futuro', '★');
    estrella.type = 'button';
    estrella.dataset.n = n;
    estrella.title = 'Me servirá a futuro';
    estrella.setAttribute('aria-label', `Clase ${n}: me servirá a futuro`);
    caja.append(estrella);
    label.append(caja);
    return label;
  }

  function render() {
    app.className = `curso-${vista}`;
    app.textContent = '';
    botonesVista.forEach((b) => b.classList.toggle('activo', b.dataset.vista === vista));

    CURSO_SECCIONES.forEach((s, i) => {
      const caja = el('section', 'curso-seccion');
      caja.dataset.s = i;

      const cab = el('div', 'curso-seccion-cab');
      cab.append(el('b', null, `Sección ${i + 1}`), el('span', null, s.nombre));
      const resumen = el('small');
      resumen.dataset.resumen = i;
      cab.append(resumen);
      caja.append(cab);

      if (vista === 'lista') {
        s.clases.forEach((c) => caja.append(clase(c, 'fila')));
      } else {
        const chips = el('div', 'curso-chips');
        s.clases.forEach((c) => chips.append(clase(c, 'chip')));
        caja.append(chips);
      }
      app.append(caja);
    });
    actualizar();
  }

  function actualizar() {
    let cuenta = 0;
    let visto = 0;
    clases.forEach((c) => {
      if (hechas.has(c[0])) { cuenta++; visto += segundos(c[2]); }
    });
    const pct = Math.round((cuenta / clases.length) * 100);
    const falta = total - visto;
    elStats.textContent = `${cuenta} de ${clases.length} clases · ${fmt(visto)} vistas de ${fmt(total)} · ${falta > 0 ? `faltan ${fmt(falta)}` : '¡curso completo!'} · ${pct}%`;
    elRelleno.style.width = `${(cuenta / clases.length) * 100}%`;
    elBarra.setAttribute('aria-valuenow', String(pct));

    CURSO_SECCIONES.forEach((s, i) => {
      const resumen = app.querySelector(`[data-resumen="${i}"]`);
      if (!resumen) return;
      const k = s.clases.filter((c) => hechas.has(c[0])).length;
      const durSeccion = s.clases.reduce((a, c) => a + segundos(c[2]), 0);
      resumen.textContent = `${k}/${s.clases.length} clases · ${fmt(durSeccion)}`;
      resumen.closest('.curso-seccion').classList.toggle('completa', k === s.clases.length);
    });
    app.querySelectorAll('label[data-n]').forEach((l) => {
      l.classList.toggle('hecha', hechas.has(+l.dataset.n));
      l.classList.toggle('ultima', +l.dataset.n === ultima);
      const n = +l.dataset.n;
      l.hidden = filtro !== 0 && !(filtro === 4 ? futuro.has(n) : niveles.get(n) === filtro);
    });
    app.querySelectorAll('.curso-nivel').forEach((b) => {
      b.setAttribute('aria-pressed', String(niveles.get(+b.dataset.n) === +b.dataset.nivel));
    });
    app.querySelectorAll('.curso-futuro').forEach((b) => {
      b.setAttribute('aria-pressed', String(futuro.has(+b.dataset.n)));
    });
    app.querySelectorAll('.curso-seccion').forEach((s) => {
      s.hidden = !s.querySelector('label[data-n]:not([hidden])');
    });
    document.querySelectorAll('[data-cuenta]').forEach((c) => {
      c.textContent = +c.dataset.cuenta === 4
        ? futuro.size
        : [...niveles.values()].filter((v) => v === +c.dataset.cuenta).length;
    });
  }

  app.addEventListener('change', async (e) => {
    const n = +e.target.dataset.n;
    if (!n) return;
    const marcada = e.target.checked;
    const ultimaAntes = ultima;
    if (marcada) { hechas.add(n); ultima = n; } else { hechas.delete(n); if (ultima === n) ultima = 0; }
    actualizar();
    const r = await post('/api/curso/clase', { curso: CURSO_CLAVE, clase: n, vista: marcada ? '1' : '0' });
    if (!r.ok) {
      // No quedó en el servidor: se deshace en pantalla para no mostrar algo falso
      if (marcada) hechas.delete(n); else hechas.add(n);
      ultima = ultimaAntes;
      render();
      toast('No se guardó en el servidor. Revisa tu conexión.', true);
    }
  });

  // Tocar un color califica la clase (y la marca como vista); tocarlo otra vez quita la calificación
  app.addEventListener('click', async (e) => {
    const boton = e.target.closest('.curso-nivel');
    if (!boton) return;
    const n = +boton.dataset.n;
    if (guardando.has(n)) return;
    guardando.add(n);
    const antes = niveles.get(n);
    const nuevo = antes === +boton.dataset.nivel ? undefined : +boton.dataset.nivel;
    if (nuevo) niveles.set(n, nuevo); else niveles.delete(n);
    const marcarVista = Boolean(nuevo) && !hechas.has(n);
    if (marcarVista) { hechas.add(n); ultima = n; }
    render();

    const enviar = (curso, vista) => post('/api/curso/clase', { curso, clase: n, vista })
      .catch(() => ({ ok: false }));
    const envios = [];
    if (antes) envios.push(enviar(claveNivel(antes), '0'));
    if (nuevo) envios.push(enviar(claveNivel(nuevo), '1'));
    if (marcarVista) envios.push(enviar(CURSO_CLAVE, '1'));
    const respuestas = await Promise.all(envios);
    guardando.delete(n);
    if (respuestas.some((r) => !r.ok)) {
      toast('No se guardó en el servidor. Revisa tu conexión.', true);
      cargarDelServidor(); // muestra lo que realmente quedó guardado
    }
  });

  app.addEventListener('click', async (e) => {
    const boton = e.target.closest('.curso-futuro');
    if (!boton) return;
    const n = +boton.dataset.n;
    const marcar = !futuro.has(n);
    if (marcar) futuro.add(n); else futuro.delete(n);
    actualizar();
    const r = await post('/api/curso/clase', { curso: CLAVE_FUTURO, clase: n, vista: marcar ? '1' : '0' })
      .catch(() => ({ ok: false }));
    if (!r.ok) {
      toast('No se guardó en el servidor. Revisa tu conexión.', true);
      cargarDelServidor();
    }
  });

  const botonesFiltro = document.querySelectorAll('[data-filtro]');
  botonesFiltro.forEach((b) => {
    b.addEventListener('click', () => {
      filtro = +b.dataset.filtro;
      botonesFiltro.forEach((x) => x.classList.toggle('activo', x === b));
      actualizar();
    });
  });

  botonesVista.forEach((b) => {
    b.addEventListener('click', () => {
      vista = b.dataset.vista;
      try { localStorage.setItem(LLAVE_VISTA, vista); } catch (e) { /* ignorar */ }
      render();
    });
  });

  // Reiniciar pide una segunda pulsación para confirmar
  let temporizador;
  btnReiniciar.addEventListener('click', () => {
    if (btnReiniciar.dataset.armado) {
      btnReiniciar.textContent = 'Reiniciar';
      delete btnReiniciar.dataset.armado;
      // Borra las clases vistas, los colores y las estrellas
      Promise.all([CURSO_CLAVE, CLAVE_FUTURO, claveNivel(1), claveNivel(2), claveNivel(3)].map(
        (curso) => post('/api/curso/reiniciar', { curso }).catch(() => ({ ok: false })),
      )).then((respuestas) => {
        if (respuestas.every((r) => r.ok)) {
          hechas.clear(); niveles.clear(); futuro.clear(); ultima = 0; render();
        } else {
          toast('No se pudo reiniciar en el servidor.', true);
          cargarDelServidor();
        }
      });
      return;
    }
    btnReiniciar.dataset.armado = '1';
    btnReiniciar.textContent = '¿Seguro? Toca otra vez';
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      btnReiniciar.textContent = 'Reiniciar';
      delete btnReiniciar.dataset.armado;
    }, 3000);
  });

  // Título de la clase al pasar el ratón (vista compacta)
  let tAuto;
  function mostrarTip(l) {
    tip.textContent = l.dataset.tip;
    tip.hidden = false;
    const r = l.getBoundingClientRect();
    const ancho = tip.offsetWidth;
    tip.style.left = `${Math.max(8, Math.min(window.innerWidth - ancho - 8, r.left))}px`;
    const arriba = r.top - tip.offsetHeight - 8;
    tip.style.top = `${arriba < 8 ? r.bottom + 8 : arriba}px`;
  }
  const ocultarTip = () => { tip.hidden = true; };

  app.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const l = e.target.closest('[data-tip]');
    if (l) mostrarTip(l);
  });
  app.addEventListener('pointerout', (e) => {
    if (e.target.closest('[data-tip]')) ocultarTip();
  });
  app.addEventListener('focusin', (e) => {
    const l = e.target.closest('[data-tip]');
    if (l) mostrarTip(l);
  });
  app.addEventListener('focusout', ocultarTip);
  app.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch') return;
    const l = e.target.closest('[data-tip]');
    if (l) {
      mostrarTip(l);
      clearTimeout(tAuto);
      tAuto = setTimeout(ocultarTip, 2500);
    }
  });

  render();
  cargarDelServidor();
})();

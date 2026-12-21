import { get, post, toast } from './modules/comun.js';
import { CURSO_CLAVE, CURSO_SECCIONES } from './modules/curso-datos.js';

// Seguimiento del curso: marca clases vistas y calcula el avance (se guarda en localStorage)
(function () {
  const app = document.querySelector('#curso-app');
  if (!app) return;

  const elStats = document.querySelector('#curso-stats');
  const elBarra = document.querySelector('#curso-barra');
  const elRelleno = document.querySelector('#curso-relleno');
  const btnReiniciar = document.querySelector('#curso-reiniciar');
  const botonesVista = document.querySelectorAll('[data-vista]');
  const tip = document.querySelector('#curso-tip');

  const LLAVE_VISTAS = `${CURSO_CLAVE}-progreso`;
  const LLAVE_VISTA = `${CURSO_CLAVE}-vista`;

  let hechas = new Set();
  let vista = 'lista';
  try {
    hechas = new Set(JSON.parse(localStorage.getItem(LLAVE_VISTAS) || '[]'));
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

  // localStorage queda solo como copia de respaldo; la fuente de verdad es el servidor
  function guardar() {
    try { localStorage.setItem(LLAVE_VISTAS, JSON.stringify([...hechas])); } catch (e) { /* ignorar */ }
  }

  async function cargarDelServidor() {
    try {
      const local = [...hechas];
      const r = await get(`/api/curso/progreso?curso=${encodeURIComponent(CURSO_CLAVE)}`);
      if (!Array.isArray(r.clases)) throw new Error('respuesta');
      hechas = new Set(r.clases);
      // Lo que solo estaba en este navegador se sube al servidor (se une, no se pierde nada)
      const nuevas = local.filter((n) => !hechas.has(n));
      if (nuevas.length) {
        const u = await post('/api/curso/importar', { curso: CURSO_CLAVE, clases: nuevas });
        if (u.ok && Array.isArray(u.clases)) hechas = new Set(u.clases);
      }
      guardar();
      render();
    } catch (e) {
      toast('No se pudo cargar tu avance del servidor.', true);
    }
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
    elStats.textContent = `${cuenta} de ${clases.length} clases · ${fmt(visto)} vistas de ${fmt(total)} · ${pct}%`;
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
    });
  }

  app.addEventListener('change', (e) => {
    const n = +e.target.dataset.n;
    if (!n) return;
    const vista1 = e.target.checked;
    if (vista1) hechas.add(n); else hechas.delete(n);
    guardar();
    actualizar();
    post('/api/curso/clase', { curso: CURSO_CLAVE, clase: n, vista: vista1 ? '1' : '0' }).then((r) => {
      if (!r.ok) toast('No se guardó en el servidor. Revisa tu conexión.', true);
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
      hechas.clear();
      guardar();
      render();
      post('/api/curso/reiniciar', { curso: CURSO_CLAVE }).then((r) => {
        if (!r.ok) toast('No se pudo reiniciar en el servidor.', true);
      });
      btnReiniciar.textContent = 'Reiniciar';
      delete btnReiniciar.dataset.armado;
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

(function () {
  'use strict';

  // ─── Enlaces antiguos ───
  // Antes todo vivía en una sola página. /#metodos y similares llevan a la página nueva.
  var SECCIONES = {
    'que-es': '/que-es', 'problema': '/que-es',
    'zre': '/decreto',
    'metodos': '/control', 'seguridad': '/control',
    'prevencion': '/prevencion', 'errores': '/prevencion',
    'faq': '/preguntas',
    'guia-brigadas': '/brigadas', 'nivel-infestacion': '/brigadas', 'protocolo-brigadistas': '/brigadas',
    'unete': '/unete',
    'referencias': '/referencias'
  };
  function redirigirAncla() {
    var id = location.hash.slice(1);
    if (Object.prototype.hasOwnProperty.call(SECCIONES, id) && !document.getElementById(id)) {
      location.replace(SECCIONES[id] + '#' + id);
    }
  }
  redirigirAncla();
  window.addEventListener('hashchange', redirigirAncla);

  // ─── Menú en celular ───
  var menuBtn = document.getElementById('menu-boton');
  var menu = document.getElementById('menu');
  function mostrarMenu(abierto) {
    menu.classList.toggle('abierto', abierto);
    menuBtn.setAttribute('aria-expanded', String(abierto));
    menuBtn.textContent = abierto ? 'Cerrar' : 'Menú';
  }
  menuBtn.addEventListener('click', function () {
    mostrarMenu(!menu.classList.contains('abierto'));
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && menu.classList.contains('abierto')) {
      mostrarMenu(false);
      menuBtn.focus();
    }
  });
  document.addEventListener('click', function (ev) {
    if (!ev.target.closest('.barra')) mostrarMenu(false);
  });

  menuBtn.closest('.barra').addEventListener('focusin', function () {
    document.body.classList.remove('bajando');
  });

  // ─── Volver arriba ───
  var arriba = document.createElement('a');
  arriba.className = 'arriba';
  arriba.href = '#contenido';
  arriba.hidden = true;
  arriba.setAttribute('aria-label', 'Volver arriba');
  arriba.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M10 18V3M3 10l7-7 7 7"/></svg>';
  document.body.appendChild(arriba);
  var ultimo = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    arriba.hidden = y < window.innerHeight * 2 || y + window.innerHeight > document.body.scrollHeight - 500;
    if (Math.abs(y - ultimo) < 8) return;
    document.body.classList.toggle('bajando', y > ultimo && y > 120 && !menu.classList.contains('abierto'));
    ultimo = y;
  }, { passive: true });

  // ─── Índice de la página: marca la sección que se está leyendo ───
  var indice = document.querySelector('.indice .ancho');
  if (indice) {
    var enlaces = Array.prototype.slice.call(indice.querySelectorAll('a'));
    var marcar = function () {
      var actual = null;
      enlaces.forEach(function (a) {
        if (document.getElementById(a.hash.slice(1)).getBoundingClientRect().top < 180) actual = a;
      });
      enlaces.forEach(function (a) {
        if (a !== actual) a.removeAttribute('aria-current');
        else if (!a.hasAttribute('aria-current')) {
          a.setAttribute('aria-current', 'true');
          indice.scrollTo({ left: a.offsetLeft - indice.offsetLeft - 24 });
        }
      });
    };
    window.addEventListener('scroll', marcar, { passive: true });
    marcar();

    var mas = document.createElement('button');
    mas.type = 'button';
    mas.className = 'indice-mas';
    mas.innerHTML = 'Más <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M1 1l7 7-7 7"/></svg>';
    mas.setAttribute('aria-label', 'Más secciones');
    indice.parentNode.appendChild(mas);
    var hayMas = function () {
      mas.hidden = indice.scrollLeft + indice.clientWidth > indice.scrollWidth - 8;
      indice.style.paddingRight = indice.scrollWidth > indice.clientWidth ? '90px' : '';
    };
    mas.addEventListener('click', function () { indice.scrollBy({ left: indice.clientWidth * 0.6 }); });
    indice.addEventListener('scroll', hayMas, { passive: true });
    window.addEventListener('resize', hayMas);
    hayMas();
    if (document.fonts) document.fonts.ready.then(hayMas);
  }

  // Marca como oprimido solo uno de los botones del grupo
  function elegir(botones, elegido) {
    botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b === elegido)); });
  }
  function botonesDe(id) {
    return Array.prototype.slice.call(document.querySelectorAll('#' + id + ' button'));
  }

  // ─── Portada: niveles de infestación ───
  var niveles = botonesDe('niveles');
  niveles.forEach(function (btn, nivel) {
    btn.addEventListener('click', function () {
      elegir(niveles, btn);
      document.getElementById('nivel-nombre').textContent = btn.dataset.nombre;
      document.getElementById('nivel-texto').textContent = btn.dataset.texto;
      var arbol = document.getElementById('arbol');
      arbol.setAttribute('aria-label', 'Mezquite ilustrado con infestación: ' + btn.dataset.nombre);
      arbol.querySelectorAll('img').forEach(function (capa) {
        var min = Number(capa.dataset.min || 0);
        var max = Number(capa.dataset.max || 4);
        capa.classList.toggle('oculta', nivel < min || nivel > max);
      });
    });
  });

  // ─── Portada: calendario ───
  var epocas = botonesDe('epocas');
  if (epocas.length) {
    var mes = new Date().getMonth();
    var actual = epocas.filter(function (b) { return Number(b.dataset.inicio) <= mes; }).pop();
    actual.querySelectorAll('i')[mes - Number(actual.dataset.inicio)].classList.add('mes-actual');
    var mostrarEpoca = function (btn) {
      elegir(epocas, btn);
      document.getElementById('epoca-titulo').textContent = btn.dataset.titulo;
      document.getElementById('epoca-meses').textContent = btn.dataset.meses + (btn === actual ? ', la época actual' : '');
      document.getElementById('epoca-texto').textContent = btn.dataset.texto;
    };
    epocas.forEach(function (btn) {
      btn.addEventListener('click', function () { mostrarEpoca(btn); });
    });
    mostrarEpoca(actual);
  }

  // ─── Referencias: filtro por tipo ───
  var filtros = botonesDe('filtros');
  filtros.forEach(function (btn) {
    btn.addEventListener('click', function () {
      elegir(filtros, btn);
      var total = 0;
      document.querySelectorAll('.referencia').forEach(function (ref) {
        ref.hidden = btn.dataset.tipo !== 'todas' && ref.dataset.tipo !== btn.dataset.tipo;
        if (!ref.hidden) total += 1;
      });
      document.getElementById('filtros-estado').textContent = total + (total === 1 ? ' fuente' : ' fuentes, de la más reciente a la más antigua');
    });
  });

  // ─── Brigadas: lista de equipo ───
  var equipo = document.getElementById('equipo');
  if (equipo) {
    var estado = document.getElementById('equipo-estado');
    var cuenta = document.createElement('span');
    var limpiar = document.createElement('button');
    limpiar.type = 'button';
    limpiar.textContent = 'Desmarcar todo';
    estado.append(cuenta, limpiar);
    var casillas = Array.prototype.slice.call(equipo.querySelectorAll('input'));
    var contar = function () {
      var listas = casillas.filter(function (c) { return c.checked; }).length;
      cuenta.textContent = listas === casillas.length ? 'Todo listo.' : 'Llevas ' + listas + ' de ' + casillas.length + '.';
      limpiar.hidden = !listas;
    };
    equipo.addEventListener('change', contar);
    limpiar.addEventListener('click', function () {
      casillas.forEach(function (c) { c.checked = false; });
      contar();
      casillas[0].focus();
    });
    contar();
  }

  // ─── Únete: formulario por FormSubmit.co ───
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/oon@azc.uam.mx';
  var form = document.getElementById('brigade-form');
  if (form) {
    var error = document.getElementById('form-error');
    var enviar = form.querySelector('button[type="submit"]');
    var textoEnviar = enviar.textContent;
    var campo = function (id) { return document.getElementById(id); };

    // Versiones anteriores guardaban aquí los datos personales
    try { localStorage.removeItem('hm_form'); } catch (e) { /* sin almacenamiento local */ }

    form.noValidate = true;
    var campoOtro = campo('campo-otro');
    var verOtro = function () { campoOtro.hidden = campo('municipio').value !== 'Otro municipio'; };
    campo('municipio').addEventListener('change', verOtro);
    verOtro();

    var marcarError = function (id, texto) {
      var c = campo(id);
      var aviso = campo(id + '-error');
      if (!aviso) {
        aviso = document.createElement('p');
        aviso.id = id + '-error';
        aviso.className = 'campo-error';
        c.parentNode.appendChild(aviso);
      }
      aviso.textContent = texto;
      aviso.hidden = !texto;
      if (texto) {
        c.setAttribute('aria-invalid', 'true');
        c.setAttribute('aria-describedby', aviso.id);
      } else {
        c.removeAttribute('aria-invalid');
        c.removeAttribute('aria-describedby');
      }
    };

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      error.textContent = '';
      var valor = function (id) { return campo(id).value.trim(); };
      var municipio = campoOtro.hidden ? valor('municipio') : valor('otro');
      var email = valor('email');
      var errores = {
        nombre: valor('nombre') ? '' : 'Escribe tu nombre completo.',
        municipio: valor('municipio') ? '' : 'Elige tu municipio.',
        otro: campoOtro.hidden || municipio ? '' : 'Escribe el nombre de tu municipio.',
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Escribe un correo válido, como nombre@correo.com.'
      };
      var conError = Object.keys(errores).filter(function (id) {
        marcarError(id, errores[id]);
        return errores[id];
      });
      if (conError.length) {
        campo(conError[0]).focus();
        return;
      }

      var tipos = [];
      form.querySelectorAll('input[name="tipo"]:checked').forEach(function (c) { tipos.push(c.value); });
      var datos = {
        nombre: valor('nombre'),
        municipio: municipio,
        email: email,
        telefono: valor('telefono'),
        experiencia: valor('experiencia'),
        'tipo de participación': tipos.join(', '),
        mensaje: valor('mensaje'),
        _subject: 'Nueva inscripción a brigada — ' + municipio,
        _captcha: 'false'
      };

      enviar.disabled = true;
      enviar.textContent = 'Enviando…';
      var corte = new AbortController();
      var reloj = setTimeout(function () { corte.abort(); }, 20000);
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(datos),
        signal: corte.signal
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res.success !== 'true' && res.success !== true) throw new Error('Error al enviar');
          campo('success-muni').textContent = municipio;
          campo('success-correo').textContent = email;
          form.hidden = true;
          var exito = campo('form-success');
          exito.hidden = false;
          exito.focus();
        })
        .catch(function (e) {
          error.textContent = e.name === 'AbortError'
            ? 'El envío tardó demasiado y no sabemos si llegó. Inténtalo de nuevo o escribe a oon@azc.uam.mx.'
            : 'No se pudo enviar. Revisa tu conexión e inténtalo de nuevo. Lo que escribiste sigue aquí.';
        })
        .then(function () {
          clearTimeout(reloj);
          enviar.disabled = false;
          enviar.textContent = textoEnviar;
        });
    });
  }
})();

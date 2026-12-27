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
    arriba.hidden = y < window.innerHeight * 2;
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
    actual.children[mes - Number(actual.dataset.inicio)].classList.add('mes-actual');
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
      document.querySelectorAll('.referencia').forEach(function (ref) {
        ref.hidden = btn.dataset.tipo !== 'todas' && ref.dataset.tipo !== btn.dataset.tipo;
      });
    });
  });

  // ─── Únete: formulario por FormSubmit.co ───
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/oon@azc.uam.mx';
  var CAMPOS = ['nombre', 'municipio', 'email', 'telefono', 'experiencia', 'mensaje'];
  var form = document.getElementById('brigade-form');
  if (form) {
    var error = document.getElementById('form-error');
    var enviar = form.querySelector('button[type="submit"]');
    var textoEnviar = enviar.textContent;
    var campo = function (id) { return document.getElementById(id); };

    // Recupera lo que la persona ya había escrito en este dispositivo
    try {
      var guardado = JSON.parse(localStorage.getItem('hm_form')) || {};
      CAMPOS.forEach(function (id) { if (guardado[id]) campo(id).value = guardado[id]; });
    } catch (e) { /* sin almacenamiento local */ }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      error.textContent = '';
      form.querySelectorAll('[aria-invalid]').forEach(function (c) { c.removeAttribute('aria-invalid'); });

      var nombre = campo('nombre').value.trim();
      var municipio = campo('municipio').value;
      var email = campo('email').value.trim();
      var falla = !nombre ? ['nombre', 'Por favor ingresa tu nombre completo.']
        : !municipio ? ['municipio', 'Por favor selecciona tu municipio.']
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? ['email', 'Por favor ingresa un correo electrónico válido.']
        : null;
      if (falla) {
        error.textContent = falla[1];
        campo(falla[0]).setAttribute('aria-invalid', 'true');
        campo(falla[0]).setAttribute('aria-describedby', 'form-error');
        campo(falla[0]).focus();
        return;
      }

      var tipos = [];
      form.querySelectorAll('input[name="tipo"]:checked').forEach(function (c) { tipos.push(c.value); });
      var datos = {
        nombre: nombre,
        municipio: municipio,
        email: email,
        telefono: campo('telefono').value,
        experiencia: campo('experiencia').value,
        'tipo de participación': tipos.join(', '),
        mensaje: campo('mensaje').value,
        _subject: 'Nueva inscripción a brigada — ' + municipio,
        _captcha: 'false'
      };
      try { localStorage.setItem('hm_form', JSON.stringify(datos)); } catch (e) { /* sin almacenamiento local */ }

      enviar.disabled = true;
      enviar.textContent = 'Enviando…';
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(datos)
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res.success !== 'true' && res.success !== true) throw new Error('Error al enviar');
          document.getElementById('success-muni').textContent = municipio;
          form.hidden = true;
          var exito = document.getElementById('form-success');
          exito.hidden = false;
          exito.focus();
        })
        .catch(function () {
          enviar.disabled = false;
          enviar.textContent = textoEnviar;
          error.textContent = 'No se pudo enviar. Verifica tu conexión e inténtalo de nuevo.';
        });
    });
  }
})();

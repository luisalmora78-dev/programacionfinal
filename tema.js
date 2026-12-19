// tema.js — Modo claro / oscuro (se recuerda en el navegador)
(function () {
  var raiz = document.documentElement;
  try {
    var guardado = localStorage.getItem('tema');
    if (guardado === 'light' || guardado === 'dark') raiz.setAttribute('data-theme', guardado);
  } catch (e) {}

  function esClaro() {
    var t = raiz.getAttribute('data-theme');
    if (t) return t === 'light';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn-tema';
    function pintar() {
      b.textContent = esClaro() ? '🌙 Modo oscuro' : '☀ Modo claro';
      b.setAttribute('aria-label', 'Cambiar entre modo claro y modo oscuro');
    }
    b.addEventListener('click', function () {
      var nuevo = esClaro() ? 'dark' : 'light';
      raiz.setAttribute('data-theme', nuevo);
      try { localStorage.setItem('tema', nuevo); } catch (e) {}
      pintar();
    });
    pintar();
    nav.appendChild(b);
  });
})();

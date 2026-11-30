/* Portfólio · Natan Sunelaitis
   1. Abas dos projetos, com suporte a mouse e teclado.
   2. Espaços de mídia: mostram a foto ou o vídeo quando o arquivo existe. */

(function () {
  'use strict';

  /* ---------- 1. Abas ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = document.querySelectorAll('[role="tabpanel"]');

  function selectTab(tab, moveFocus) {
    var id = tab.dataset.tab;
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (p) { p.hidden = p.dataset.panel !== id; });
    if (moveFocus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { selectTab(tab, false); });

    // Setas esquerda/direita alternam entre as abas; Home e End vão à primeira e à última.
    tab.addEventListener('keydown', function (event) {
      var next = null;
      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          next = tabs[(index + 1) % tabs.length];
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          next = tabs[(index - 1 + tabs.length) % tabs.length];
          break;
        case 'Home':
          next = tabs[0];
          break;
        case 'End':
          next = tabs[tabs.length - 1];
          break;
        default:
          return;
      }
      event.preventDefault();
      selectTab(next, true);
    });
  });

  /* ---------- 2. Espaços de mídia ----------
     Cada [data-media] tem um marcador e uma <img> ou <video>.
     Se o arquivo carregar, o marcador some e a mídia aparece.
     Se o arquivo ainda não existir, o marcador continua visível. */
  document.querySelectorAll('[data-media]').forEach(function (frame) {
    var media = frame.querySelector('img, video');
    if (!media) return;

    function show() { frame.classList.add('is-loaded'); }

    if (media.tagName === 'IMG') {
      if (media.complete && media.naturalWidth > 0) show();
      else media.addEventListener('load', show, { once: true });
    } else {
      if (media.readyState >= 1) show();
      else media.addEventListener('loadedmetadata', show, { once: true });
    }
  });
})();

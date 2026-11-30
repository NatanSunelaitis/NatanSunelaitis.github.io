/* Portfólio · Natan Sunelaitis
   1. Abas dos projetos, com suporte a mouse e teclado.
   2. Espaços de mídia: mostram a foto ou o vídeo quando o arquivo existe.
   3. Retrato do topo: acompanha levemente o mouse. */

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
  /* ---------- 3. Retrato do topo ----------
     Em telas com mouse, cartão, foto e destaques se deslocam em
     profundidades diferentes conforme o ponteiro se move pelo topo. */
  var portrait = document.querySelector('[data-portrait]');
  var hero = document.querySelector('.hero');
  var canMove = window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (portrait && hero && canMove) {
    var frame = null;
    hero.addEventListener('pointermove', function (event) {
      var r = portrait.getBoundingClientRect();
      var x = (event.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      var y = (event.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      x = Math.max(-1, Math.min(1, x));
      y = Math.max(-1, Math.min(1, y));
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        portrait.style.setProperty('--px', x.toFixed(3));
        portrait.style.setProperty('--py', y.toFixed(3));
      });
    });
    hero.addEventListener('pointerleave', function () {
      portrait.style.setProperty('--px', 0);
      portrait.style.setProperty('--py', 0);
    });
  }
})();

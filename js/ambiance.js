/* Ambiance décorative : arrière-plan flou, lampes, lumière au pointeur, apparitions.
   Le site reste entièrement utilisable sans ce fichier. */
(function () {
  'use strict';

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var body = document.body;

  function el(tag, cls, parent) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (parent) parent.appendChild(n);
    return n;
  }

  /* --- Rayonnages lointains et poussières de lumière --- */
  var depth = el('div', 'depth');
  depth.setAttribute('aria-hidden', 'true');
  var far = el('div', 'depth-far', depth);
  var colors = ['#a9442f', '#1f4e5f', '#2d5a4a', '#6f5516', '#3b3f63', '#7a2e48', '#d9c9a3'];
  ['left', 'right'].forEach(function (side, s) {
    var bookcase = el('div', 'far-case ' + side, far);
    for (var r = 0; r < 5; r++) {
      var shelf = el('div', 'far-shelf', bookcase);
      for (var i = 0; i < 16; i++) {
        var k = i * 7 + r * 13 + s * 5;
        var book = el('i', null, shelf);
        book.style.width = (14 + k % 17) + 'px';
        book.style.height = (80 + (k * 11) % 60) + 'px';
        book.style.background = colors[k % colors.length];
      }
    }
  });
  for (var j = 0; j < 14; j++) {
    var dot = el('span', 'bokeh', far);
    var size = 8 + (j * 7) % 26;
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = (j * 37) % 100 + '%';
    dot.style.top = (j * 53) % 100 + '%';
    dot.style.setProperty('--t', (12 + j % 7 * 2) + 's');
    dot.style.setProperty('--d', -(j * 1.7) + 's');
  }
  body.insertBefore(depth, body.firstChild);

  /* --- Lampes : un clic allume ou éteint (choix mémorisé) --- */
  var lit = true;
  try { lit = localStorage.getItem('lampes') !== 'off'; } catch (e) { /* stockage indisponible */ }
  var lamps = [];
  function setLights(on) {
    lit = on;
    body.classList.toggle('lights-off', !on);
    lamps.forEach(function (l) { l.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  var hero = document.querySelector('.hero');
  if (hero) {
    var box = el('div', 'lamps', hero);
    [110, 200, 140].forEach(function (cord) {
      var lamp = el('button', 'lamp', box);
      lamp.type = 'button';
      lamp.setAttribute('aria-label', 'Lumière de la bibliothèque');
      lamp.title = 'Allumer / éteindre';
      lamp.style.setProperty('--cord', cord + 'px');
      el('span', 'lamp-cord', lamp);
      el('span', 'lamp-shade', lamp);
      el('span', 'lamp-bulb', lamp);
      el('span', 'lamp-beam', lamp);
      lamp.addEventListener('click', function () {
        setLights(!lit);
        try { localStorage.setItem('lampes', lit ? 'on' : 'off'); } catch (e) { /* ignoré */ }
      });
      lamps.push(lamp);
    });
  }
  setLights(lit);

  /* --- Lumière et parallaxe au pointeur (souris seulement) --- */
  if (window.matchMedia('(pointer: fine)').matches) {
    var lantern = el('div', 'lantern', body);
    lantern.setAttribute('aria-hidden', 'true');
    var x = 0, y = 0, queued = false;
    window.addEventListener('pointermove', function (ev) {
      x = ev.clientX; y = ev.clientY;
      if (queued || calm.matches) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        lantern.classList.add('on');
        lantern.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
        far.style.setProperty('--px', (x / innerWidth - 0.5).toFixed(3));
        far.style.setProperty('--py', (y / innerHeight - 0.5).toFixed(3));
      });
    });
    document.documentElement.addEventListener('pointerleave', function () { lantern.classList.remove('on'); });
  }

  /* --- Livres rangés l'un après l'autre --- */
  Array.prototype.forEach.call(document.querySelectorAll('.shelf-books .book'), function (b, i) {
    b.style.setProperty('--i', i);
  });

  /* --- La couverture pivote quand on change de livre --- */
  var cover = document.getElementById('cover');
  var title = document.getElementById('cover-title');
  if (cover && title) {
    new MutationObserver(function () {
      cover.classList.remove('flip');
      void cover.offsetWidth;
      cover.classList.add('flip');
    }).observe(title, { childList: true });
  }

  /* --- Apparitions au défilement --- */
  if ('IntersectionObserver' in window && Element.prototype.animate && !calm.matches) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        seen.unobserve(en.target);
        en.target.animate(
          [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
          { duration: 700, easing: 'ease-out' }
        );
      });
    }, { threshold: 0.1 });
    Array.prototype.forEach.call(
      document.querySelectorAll('.about-title, .about-body, .contact .wrap, .toc-fiche > *, .chapter, .site-footer .wrap'),
      function (n) {
        if (n.getBoundingClientRect().top > innerHeight) seen.observe(n);
      }
    );
  }
})();

/* La vie de la bibliothèque. Décor et petits plus : le site fonctionne sans ce fichier. */
(function () {
  'use strict';

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* --- Mémoire des livres consultés (dans ce navigateur seulement) --- */
  var read = [];
  try { read = JSON.parse(localStorage.getItem('fiche-de-pret')) || []; } catch (e) { /* indisponible */ }
  if (!Array.isArray(read)) read = [];
  function remember(title) {
    if (read.indexOf(title) !== -1) return false;
    read.push(title);
    try { localStorage.setItem('fiche-de-pret', JSON.stringify(read)); } catch (e) { /* ignoré */ }
    return true;
  }

  var pageTitle = document.querySelector('.leaf h1');
  if (pageTitle) remember(pageTitle.textContent.trim());

  /* --- Accueil --- */
  var books = all('.shelf-books .book:not(.is-blank)');
  var titleOf = function (b) { return b.querySelector('.spine-title').textContent; };
  var pupitre = document.querySelector('.pupitre');

  if (books.length && pupitre) {
    /* Fiche de prêt */
    var loan = el('div', 'loan');
    var count = el('p');
    var list = el('ul', 'stamps');
    loan.appendChild(count);
    loan.appendChild(list);
    pupitre.appendChild(loan);
    var titles = books.map(titleOf);

    var drawLoan = function (fresh) {
      var seen = read.filter(function (t) { return titles.indexOf(t) !== -1; });
      count.textContent = seen.length === titles.length
        ? 'Fiche de prêt : vous avez tout lu. La bibliothèque vous remercie !'
        : 'Fiche de prêt : ' + seen.length + ' ouvrage(s) consulté(s) sur ' + titles.length;
      list.textContent = '';
      seen.forEach(function (t, i) {
        var li = el('li', t === fresh ? 'fresh' : '', t);
        li.style.setProperty('--r', ((i * 5) % 9 - 4) + 'deg');
        list.appendChild(li);
      });
    };
    books.forEach(function (b) {
      b.addEventListener('click', function () {
        if (remember(titleOf(b))) drawLoan(titleOf(b));
      });
    });
    drawLoan();

    /* Flèches gauche / droite pour passer d'un livre à l'autre */
    document.getElementById('shelves').addEventListener('keydown', function (ev) {
      var i = books.indexOf(ev.target);
      var step = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
      if (i === -1 || !step) return;
      ev.preventDefault();
      var next = books[(i + step + books.length) % books.length];
      next.focus();
      next.click();
    });

    /* Le chat : il dort sur le premier rayon, et conseille un livre quand on le réveille */
    var row = document.querySelector('.shelf-books');
    var cat = el('button', 'cat');
    cat.type = 'button';
    cat.setAttribute('aria-label', 'Réveiller le chat pour qu’il conseille un livre');
    cat.title = 'Un conseil de lecture ?';
    cat.innerHTML =
      '<svg viewBox="0 0 120 96" aria-hidden="true" fill="currentColor">' +
      '<path class="tail" d="M90 90c22 4 30-12 22-24" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>' +
      '<g class="body"><ellipse cx="64" cy="72" rx="40" ry="24"/>' +
      '<circle cx="34" cy="56" r="22"/><path d="M15 46 17 22 33 36zM53 46 51 22 35 36z"/>' +
      '<g stroke="#2a1d12" stroke-width="2.5" fill="none" stroke-linecap="round">' +
      '<path class="eyes-shut" d="M22 54q4 4 8 0M39 54q4 4 8 0"/>' +
      '<path d="M32 63q2 3 4 0"/></g>' +
      '<g class="eyes-open" fill="#2a1d12"><circle cx="26" cy="54" r="3.5"/><circle cx="43" cy="54" r="3.5"/></g></g></svg>';
    row.appendChild(cat);
    var says = el('p', 'cat-says');
    says.setAttribute('role', 'status');
    row.closest('.shelf-rail').parentNode.appendChild(says);

    var naps;
    cat.addEventListener('click', function () {
      var current = document.querySelector('.book.is-selected');
      var pool = books.filter(function (b) { return b !== current && read.indexOf(titleOf(b)) === -1; });
      if (!pool.length) pool = books.filter(function (b) { return b !== current; });
      var pick = pool[Math.floor(Math.random() * pool.length)];
      pick.click();
      says.textContent = 'Mrrrou… Le chat vous conseille « ' + titleOf(pick) + ' », à voir sur le pupitre.';
      cat.classList.add('awake');
      clearTimeout(naps);
      naps = setTimeout(function () { cat.classList.remove('awake'); says.textContent = ''; }, 6000);
    });

    /* Le livre s'ouvre avant d'afficher la page du projet */
    var cta = document.getElementById('pupitre-cta');
    cta.addEventListener('click', function (ev) {
      if (calm.matches || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      var cover = document.getElementById('cover');
      var veil = el('div', 'opening');
      veil.setAttribute('aria-hidden', 'true');
      var book = el('div', 'opening-book');
      var face = el('div', 'opening-face', document.getElementById('cover-title').textContent);
      face.style.background = cover.style.background;
      face.style.color = cover.style.color;
      book.appendChild(face);
      veil.appendChild(book);
      document.body.appendChild(veil);
      var url = cta.href;
      setTimeout(function () { location.href = url; }, 850);
    });
    /* Retour arrière : on retire le voile resté en cache */
    window.addEventListener('pageshow', function () {
      all('.opening').forEach(function (n) { n.remove(); });
    });
  }

  /* --- Pages projet : marque-page qui descend avec la lecture, clic pour remonter --- */
  if (pageTitle) {
    var ribbon = el('button', 'ribbon');
    ribbon.type = 'button';
    ribbon.setAttribute('aria-label', 'Revenir au début du livre');
    ribbon.title = 'Revenir au début';
    ribbon.addEventListener('click', function () { window.scrollTo(0, 0); });
    document.body.appendChild(ribbon);
    var place = function () {
      var max = document.documentElement.scrollHeight - innerHeight;
      var p = max > 0 ? Math.min(1, scrollY / max) : 1;
      ribbon.style.height = (40 + p * (innerHeight - 56)) + 'px';
    };
    addEventListener('scroll', place, { passive: true });
    addEventListener('resize', place);
    place();
  }
})();

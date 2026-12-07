/* La bibliothèque : étagères, filtres et pupitre.
   Pour ajouter un livre, copiez un objet dans la liste SHELVES ci-dessous. */
(function () {
  'use strict';

  var CAT_LABELS = {
    projets: 'Projet',
    competences: 'Compétence BUT',
    outils: 'Outil'
  };

  var TODO = '[Décrivez ce que vous avez fait en lien avec cette compétence : cours, TP, projet.]';

  /* Champs d'un livre :
     id, title (titre sur le dos), full (titre complet, facultatif), cat, mark (petit texte en bas du dos),
     bg / fg (couleurs), w / h (largeur / hauteur du dos en px), blurb, rows (lignes du pupitre),
     href + cta (lien vers une page, facultatifs), blank (livre « à paraître »). */
  var SHELVES = [
    { title: 'Projets', roman: 'Rayon I', books: [
      { id: 'latice', title: 'Latice', cat: 'projets', mark: '2026', bg: '#a9442f', fg: '#fff4e0', w: 96, h: 300,
        blurb: 'Le jeu de plateau Latice en application Java : un arbitre, des tuiles à glisser-déposer en JavaFX, un mode console et des tests JUnit. Réalisé en équipe de quatre.',
        rows: [['Cadre', 'SAÉ S2.01 du BUT Informatique'], ['Période', 'Janvier – mai 2026'], ['Équipe', '4 personnes'], ['Outils', 'Java 21, JavaFX, Maven, JUnit 5'], ['Code', 'Dépôt GitHub privé']],
        href: 'latice.html' },
      { id: 'sutom', title: 'SUTOM', cat: 'projets', mark: '2025', bg: '#1f4e5f', fg: '#f2e8cf', w: 72, h: 275,
        blurb: 'Un SUTOM conçu de A à Z : une application console entièrement écrite en Python, avec de la programmation algorithmique, réalisée en binôme.',
        rows: [['Cadre', 'SAÉ du BUT Informatique'], ['Période', 'Octobre – décembre 2025'], ['Équipe', 'Binôme'], ['Outils', 'Python']],
        href: 'sutom.html' },
      { id: 'next1', title: 'À paraître', cat: 'projets', mark: '···', blank: true, bg: '#1b2a24', fg: '#c9c3b1', w: 66, h: 285,
        blurb: 'Ce livre n’est pas encore écrit. La place est réservée pour le prochain projet.',
        rows: [['Statut', 'À paraître']] },
      { id: 'next2', title: 'À paraître', cat: 'projets', mark: '···', blank: true, bg: '#1b2a24', fg: '#c9c3b1', w: 66, h: 262,
        blurb: 'Ce livre n’est pas encore écrit. La place est réservée pour le prochain projet.',
        rows: [['Statut', 'À paraître']] }
    ] },
    { title: 'Les six compétences du BUT', roman: 'Rayon II', books: [
      { id: 'c-dev', title: 'Développer', full: 'Réaliser un développement d’application', cat: 'competences', mark: 'BUT', bg: '#2d5a4a', fg: '#f4f0e0', w: 84, h: 290,
        blurb: 'Concevoir, coder, tester : Latice (Java, JavaFX, JUnit) et le SUTOM (Python) sont mes deux applications complètes.',
        rows: [['Référentiel', 'BUT Informatique'], ['Preuves', 'Latice, SUTOM']],
        href: 'latice.html', cta: 'Voir Latice →' },
      { id: 'c-opt', title: 'Optimiser', full: 'Optimiser des applications informatiques', cat: 'competences', mark: 'BUT', bg: '#6f5516', fg: '#fff6dc', w: 78, h: 270,
        blurb: TODO,
        rows: [['Référentiel', 'BUT Informatique'], ['Preuves', '[À compléter]']] },
      { id: 'c-adm', title: 'Administrer', full: 'Administrer des systèmes informatiques communicants complexes', cat: 'competences', mark: 'BUT', bg: '#3b3f63', fg: '#eef0f5', w: 88, h: 300,
        blurb: TODO,
        rows: [['Référentiel', 'BUT Informatique'], ['Preuves', '[À compléter]']] },
      { id: 'c-data', title: 'Gérer les données', full: 'Gérer des données de l’information', cat: 'competences', mark: 'BUT', bg: '#7a2e48', fg: '#fbeef2', w: 92, h: 275,
        blurb: 'SQL et PostgreSQL font partie de mes outils. [Précisez le TP ou le projet où vous avez manipulé des données.]',
        rows: [['Référentiel', 'BUT Informatique'], ['Preuves', '[À compléter]']] },
      { id: 'c-proj', title: 'Conduire un projet', full: 'Conduire un projet', cat: 'competences', mark: 'BUT', bg: '#d9c9a3', fg: '#2a2218', w: 94, h: 305,
        blurb: 'Avant le premier code de Latice, l’équipe a posé son analyse : diagramme de cas d’utilisation, diagramme de classes et glossaire métier.',
        rows: [['Référentiel', 'BUT Informatique'], ['Preuves', 'Latice (dossier d’analyse)']],
        href: 'latice.html', cta: 'Voir Latice →' },
      { id: 'c-team', title: 'Collaborer', full: 'Collaborer au sein d’une équipe informatique', cat: 'competences', mark: 'BUT', bg: '#a2452b', fg: '#ffffff', w: 80, h: 262,
        blurb: 'Équipe de quatre sur Latice, binôme sur le SUTOM, code versionné sur GitHub.',
        rows: [['Référentiel', 'BUT Informatique'], ['Preuves', 'Latice (équipe de 4), SUTOM (binôme)']],
        href: 'latice.html', cta: 'Voir Latice →' }
    ] },
    { title: 'Ouvrages de référence', roman: 'Rayon III', books: [
      { id: 'python', title: 'Python', cat: 'outils', mark: 'réf.', bg: '#e8d9a8', fg: '#2a2218', w: 72, h: 290,
        blurb: 'Mon langage de départ : utilisé pour le SUTOM, une application console entièrement en Python.',
        rows: [['Type', 'Langage'], ['Vu dans', 'SUTOM']] },
      { id: 'java-ref', title: 'Java · JavaFX', cat: 'outils', mark: 'réf.', bg: '#9a3f2c', fg: '#ffffff', w: 88, h: 300,
        blurb: 'Java pour la logique, JavaFX pour l’interface : le duo de Latice, avec Maven pour la construction et JUnit 5 pour les tests.',
        rows: [['Type', 'Langage et bibliothèque'], ['Vu dans', 'Latice']] },
      { id: 'sql', title: 'SQL · PostgreSQL', cat: 'outils', mark: 'réf.', bg: '#3f6b5a', fg: '#f4f0e0', w: 90, h: 268,
        blurb: 'Bases de données relationnelles avec PostgreSQL. [Précisez où vous l’avez utilisé : cours, projet…]',
        rows: [['Type', 'Base de données']] },
      { id: 'git', title: 'Git · GitHub', cat: 'outils', mark: 'réf.', bg: '#1c1c1c', fg: '#e8d9a8', w: 78, h: 280,
        blurb: 'Versionner et collaborer : GitHub a servi de socle au travail d’équipe sur Latice (dépôt privé). Mon profil : Dramys.',
        rows: [['Type', 'Outil'], ['Vu dans', 'Latice'], ['Profil', 'Dramys']] },
      { id: 'anglais', title: 'Anglais C1', cat: 'outils', mark: 'C1', bg: '#efe6d2', fg: '#1d1a16', w: 80, h: 258,
        blurb: 'Anglais courant, niveau C1. Allemand : notions.',
        rows: [['Type', 'Langue'], ['Niveau', 'C1']] }
    ] }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var shelvesEl = $('shelves');
  var bookEls = {};
  var byId = {};
  var state = { sel: null, filter: 'all' };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function labelOf(b) {
    return b.blank ? 'À paraître' : CAT_LABELS[b.cat];
  }

  /* --- Étagères --- */
  SHELVES.forEach(function (shelf) {
    var wrap = el('div');

    var head = el('div', 'shelf-head');
    head.appendChild(el('h2', null, shelf.title));
    head.appendChild(el('span', 'shelf-roman', shelf.roman));
    wrap.appendChild(head);

    var rail = el('div', 'shelf-rail');
    var row = el('div', 'shelf-books');

    shelf.books.forEach(function (b) {
      byId[b.id] = b;
      var btn = el('button', 'book' + (b.w >= 82 ? ' is-wide' : '') + (b.blank ? ' is-blank' : ''));
      btn.type = 'button';
      btn.style.width = b.w + 'px';
      btn.style.height = b.h + 'px';
      btn.style.background = b.bg;
      btn.style.color = b.fg;
      btn.setAttribute('aria-label', (b.full || b.title) + ', ' + labelOf(b) + ', ' + b.mark);
      btn.setAttribute('aria-pressed', 'false');

      var rule = el('span', 'rule');
      rule.setAttribute('aria-hidden', 'true');
      btn.appendChild(rule);
      btn.appendChild(el('span', 'spine-title', b.title));
      btn.appendChild(el('span', 'mark', b.mark));

      btn.addEventListener('click', function () { select(b.id); });
      bookEls[b.id] = btn;
      row.appendChild(btn);
    });

    var end = el('div', 'bookend');
    end.setAttribute('aria-hidden', 'true');
    row.appendChild(end);
    rail.appendChild(row);
    wrap.appendChild(rail);

    var board = el('div', 'shelf-board');
    board.setAttribute('aria-hidden', 'true');
    wrap.appendChild(board);

    shelvesEl.appendChild(wrap);
  });

  /* --- Pupitre --- */
  function renderPupitre() {
    var b = state.sel ? byId[state.sel] : null;
    $('pupitre-body').hidden = !b;
    $('pupitre-empty').hidden = !!b;
    if (!b) return;

    var cover = $('cover');
    cover.style.background = b.bg;
    cover.style.color = b.fg;
    cover.classList.toggle('is-blank', !!b.blank);
    $('cover-kicker').textContent = labelOf(b);
    $('cover-title').textContent = b.title;
    $('cover-mark').textContent = b.mark;

    $('pupitre-title').textContent = b.full || b.title;
    $('pupitre-blurb').textContent = b.blurb;

    var dl = $('pupitre-rows');
    dl.textContent = '';
    b.rows.forEach(function (r) {
      dl.appendChild(el('dt', null, r[0]));
      dl.appendChild(el('dd', null, r[1]));
    });

    var cta = $('pupitre-cta');
    if (b.href) {
      cta.href = b.href;
      cta.textContent = b.cta || 'Ouvrir le livre →';
      cta.hidden = false;
    } else {
      cta.hidden = true;
    }
  }

  function renderBooks() {
    Object.keys(bookEls).forEach(function (id) {
      var b = byId[id];
      var btn = bookEls[id];
      var on = id === state.sel;
      btn.classList.toggle('is-selected', on);
      btn.classList.toggle('is-dim', state.filter !== 'all' && state.filter !== b.cat);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function select(id, silent) {
    state.sel = id;
    renderBooks();
    renderPupitre();
    if (silent) return;
    try {
      if (id) history.replaceState(null, '', '#' + id);
      else history.replaceState(null, '', location.pathname + location.search);
    } catch (e) { /* ouverture en file:// : on ignore */ }
  }

  /* --- Filtres --- */
  var chips = document.querySelectorAll('#filters .chip');
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      state.filter = chip.getAttribute('data-filter');
      Array.prototype.forEach.call(chips, function (c) {
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      renderBooks();
    });
  });

  $('put-back').addEventListener('click', function () { select(null); });

  /* --- Départ : #id dans l'adresse, sinon Latice sur le pupitre --- */
  var fromHash = decodeURIComponent((location.hash || '').slice(1));
  select(byId[fromHash] ? fromHash : 'latice', true);
  if (byId[fromHash] && bookEls[fromHash]) {
    var target = document.getElementById('rayons');
    if (target) target.scrollIntoView();
  }
})();

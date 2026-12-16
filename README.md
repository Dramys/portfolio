# Portfolio — Raphaël Rouillon

Mon portfolio de développeur junior, construit comme une bibliothèque : chaque livre est un projet universitaire du BUT Informatique (Limoges).

- **Latice** — jeu de plateau en Java / JavaFX, réalisé en équipe de quatre.
- **SUTOM** — jeu de mots en console, entièrement en Python, réalisé en binôme.

Site statique en HTML, CSS et JavaScript : aucun outil de build, aucune dépendance.

## Ouvrir le site en local

Ouvrir `index.html` dans un navigateur, ou, depuis ce dossier :

```bash
python3 -m http.server 8000
```

puis aller sur <http://localhost:8000>.

Les polices (Fraunces et Inter) viennent de Google Fonts. Hors ligne, le site utilise des polices de secours.

## Structure

| Fichier | Rôle |
| --- | --- |
| `index.html` | La bibliothèque : étagères, filtres, pupitre, à propos, contact |
| `latice.html`, `sutom.html` | Une page « livre ouvert » par projet |
| `js/library.js` | La liste des livres (tableau `SHELVES`, en haut du fichier) |
| `css/style.css` | Tout le style ; les couleurs sont dans `:root` |
| `css/ambiance.css`, `js/ambiance.js` | Décor : lampes, arrière-plan flou, animations (à retirer des pages pour revenir au style sobre) |
| `css/vie.css`, `js/vie.js` | Chat conseiller, fiche de prêt, livre qui s’ouvre, marque-page, navigation aux flèches |
| `assets/` | Images des pages projet |

## Ajouter un livre

1. Dans `js/library.js`, copier un objet de `SHELVES` et changer `id`, `title`, `cat`, `bg` / `fg` (couleurs du dos) et `w` / `h` (taille).
2. Pour lui donner une page, copier `sutom.html`, la renommer, et ajouter `href: 'ma-page.html'` à l'objet.

## À compléter

Les textes entre crochets (soulignés en pointillés dorés sur les pages) sont des emplacements : captures d'écran, part du travail, bilans.

## Mise en ligne (GitHub Pages)

Dans le dépôt : *Settings* → *Pages* → *Deploy from a branch* → branche `main`, dossier `/ (root)`.

# gentililorenzo.github.io

Personal site of Lorenzo Gentili, in Italian and English, built with [Hugo](https://gohugo.io/) and published with GitHub Pages.

The pages are generated from `data/*.json`, an export of a private knowledge base that keeps only public, approved data. `data/` is not edited by hand: changes go through the knowledge base and a new export.

No analytics, no cookies and no external resources: the site uses the system fonts, and its only script keeps the chosen theme and language in the visitor's browser (`localStorage`).

Build: `hugo --gc --minify`, then copy `public/it/404.html` to `public/404.html`. The workflow in `.github/workflows/pages.yml` does the same on every push to `main`.

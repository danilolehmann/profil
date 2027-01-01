# Profilseite von Danilo Lehmann

Statische, kompakte One-Pager-Profilseite im dunklen Design mit Blaagrün-Akzent.
Kein Build, keine Abhängigkeiten – einfach `index.html` im Browser öffnen.

## Struktur

- `index.html` – Inhalt
- `style.css` – komplettes Styling (Design-Tokens oben unter `:root`)
- `script.js` – Footer-Jahr + Header-Linie beim Scrollen
- `icon.svg` – Favicon
- `fonts/` – Clash Display & Satoshi, lokal eingebunden (offline-fähig)

## Inhalte anpassen

1. In `index.html` nach `TODO` suchen – dort stehen die offenen Platzhalter
   (Impressum, Datenschutz).
2. Portrait: `img/portrait.jpg` ist eine optimierte Kopie von
   `~/Pictures/profil.jpeg`. Für ein anderes Foto einfach eine neue
   `img/portrait.jpg` ablegen – idealerweise ca. 800–1000 px auf der Breitseite.
3. Farben/Schriften: in `style.css` oben unter `:root` anpassen.

## Schriften

„Clash Display“ und „Satoshi“ stammen von [fontshare.com](https://www.fontshare.com)
und stehen unter der SIL Open Font License. Die woff2-Dateien liegen lokal in
`fonts/`, damit die Seite auch ohne Internetzugang mit den richtigen Schriften
läuft.

## Veröffentlichen

Der Ordner kann 1:1 zu jedem statischen Hoster hochgeladen werden
(z. B. GitHub Pages, Netlify oder ein eigener Webserver).

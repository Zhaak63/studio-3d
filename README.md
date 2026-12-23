# Studio 3D Zhaak

Mets ton logo en 3D, anime-le, ajoute ton fond et télécharge-le. Gratuit, sans filigrane, et tout reste sur ton appareil.

- **Logo** : SVG, PNG, WebP ou JPG (fond uni retiré automatiquement)
- **10 finitions**, 4 lumières, halo et ombre
- **10 animations**, durée et amplitude réglables
- **Fond** : ton image, le fond Zhaak, un dégradé, une couleur ou transparent
- **Export** : MP4, WebM transparent, PNG, suite PNG, et GIF ajusté aux limites de Discord (message, avatar, emoji, sticker)

## Mettre en ligne

Settings > Pages > Source : *Deploy from a branch* > `main` et `/ (root)` > Save.
Il n'y a rien à compiler.

## Fichiers

- `js/contour.js` : lecture du logo et tracé des contours
- `js/scene.js` : matières, lumières, animations (une ligne = une animation)
- `js/export.js` : création des fichiers
- `js/app.js` : interface

Pour tester chez toi : `python3 -m http.server` dans ce dossier, puis http://localhost:8000.
Les licences des bibliothèques sont dans `LICENCES.txt`.

# Studio 3D Zhaak

Mets ton logo en 3D, anime-le, ajoute ton fond et télécharge-le. Gratuit, sans filigrane, et tout reste sur ton appareil.

Neuf onglets, chacun avec son adresse : `#logo`, `#banniere`, `#icone`, `#message`, `#couleur`, `#polices`, `#dates`, `#invitation`, `#images`.

- **Icône de rôle** : formes, dégradés, 1 512 symboles Phosphor embarqués, export PNG
- **Message** : composants V2 ou embed classique, aperçu, JSON, discord.js, webhook, modèles, lien de partage
- **Texte coloré**, **Polices**, **Dates**, **Invitation** de bot
- **Images** : emojis collés, lien d'invitation, bot ou JSON, un par un ou en ZIP. Aucun token de compte n'est demandé.

Ces outils viennent d'[Aesthetic Creators](https://github.com/Zhaak63/Role-Icon-Downloader), repris dans la DA Zhaak.


- **Bannières Discord** : profil, serveur, invitation, événement, embed, aux bonnes dimensions
- **Séquence cinéma** : gros plan, passage le long de l'arête, dérive, recul, en boucle
- **Aperçu dans Discord** : ta bannière avec l'avatar et le pseudo, ou au-dessus des salons
- **Texte 3D**, arêtes lumineuses, 5 styles de lueur, éclairs, étincelles
- **Logo** : SVG, PNG, WebP ou JPG (fond uni retiré automatiquement)
- **15 finitions**, 4 lumières, halo et ombre
- **10 animations**, durée et amplitude réglables
- **Fond** : ton image, le fond Zhaak, un dégradé, une couleur ou transparent
- **Export** : MP4, WebM transparent, PNG, suite PNG, et GIF ajusté aux limites de Discord (message, avatar, emoji, sticker)

## Mettre en ligne

Settings > Pages > Source : *Deploy from a branch* > `main` et `/ (root)` > Save.
Il n'y a rien à compiler.

## Fichiers

- `js/contour.js` : lecture du logo et tracé des contours
- `js/scene.js` : matières, lumières, animations (une ligne = une animation)
- `js/onglets.js` : navigation ; `js/outils.js` et `outils.css` : les outils Discord
- `js/banniere.js` : formats, textes et décors des bannières
- `js/cinema.js` : plans de caméra, lueurs et effets animés
- `js/export.js` : création des fichiers
- `js/app.js` : interface

Pour tester chez toi : `python3 -m http.server` dans ce dossier, puis http://localhost:8000.
Les licences des bibliothèques sont dans `LICENCES.txt`.

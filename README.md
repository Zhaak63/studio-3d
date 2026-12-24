<div align="center">

<a href="https://zhaak63.github.io/studio-3d/"><img src="docs/entete.webp" alt="Zhaak Kit : ton Discord, à ton image. Neuf outils gratuits, sans compte et sans filigrane." width="100%"></a>

<br><br>

Mets ton logo en 3D, anime ta bannière et soigne tes messages Discord.<br>
Tout se passe dans ton navigateur, il n'y a rien à installer.

<a href="https://zhaak63.github.io/studio-3d/"><img src="docs/bouton.webp" alt="Ouvrir Zhaak Kit" width="250"></a>

</div>

<br>

## Une bannière faite avec

<a href="https://zhaak63.github.io/studio-3d/#banniere"><img src="docs/banniere.gif" alt="Bannière animée : la caméra passe le long du logo Zhaak en 3D, puis recule" width="100%"></a>

Tu importes ton logo, tu choisis une ambiance, tu télécharges. La caméra, la lumière et la boucle sont déjà réglées, et tu peux tout changer.

<br>

## Les neuf outils

Clique sur une image pour ouvrir l'outil.

<table>
  <tr>
    <td width="50%"><a href="https://zhaak63.github.io/studio-3d/#logo"><img src="docs/logo.webp" alt="Logo 3D : dépose un SVG ou un PNG, exporte en vidéo ou en GIF"></a></td>
    <td width="50%"><a href="https://zhaak63.github.io/studio-3d/#banniere"><img src="docs/banniere.webp" alt="Bannière animée : profil, serveur, événement ou embed"></a></td>
  </tr>
  <tr>
    <td><a href="https://zhaak63.github.io/studio-3d/#icone"><img src="docs/icone.webp" alt="Icône de rôle : plus de 1 500 symboles, ou ton image"></a></td>
    <td><a href="https://zhaak63.github.io/studio-3d/#message"><img src="docs/message.webp" alt="Message : compose tes embeds et tes boutons avec un aperçu"></a></td>
  </tr>
  <tr>
    <td><a href="https://zhaak63.github.io/studio-3d/#couleur"><img src="docs/couleur.webp" alt="Texte coloré : de la couleur dans un message, sans bot"></a></td>
    <td><a href="https://zhaak63.github.io/studio-3d/#polices"><img src="docs/polices.webp" alt="Polices : 21 styles pour ton pseudo et tes salons"></a></td>
  </tr>
  <tr>
    <td><a href="https://zhaak63.github.io/studio-3d/#dates"><img src="docs/dates.webp" alt="Dates : un seul message, et chacun lit son heure"></a></td>
    <td><a href="https://zhaak63.github.io/studio-3d/#invitation"><img src="docs/invitation.webp" alt="Invitation de bot : coche les permissions, copie le lien"></a></td>
  </tr>
  <tr>
    <td><a href="https://zhaak63.github.io/studio-3d/#images"><img src="docs/images.webp" alt="Images d'un serveur : emojis, stickers, icônes et bannière"></a></td>
    <td align="center"><a href="https://zhaak63.github.io/studio-3d/"><img src="docs/bouton.webp" alt="Ouvrir Zhaak Kit" width="250"></a></td>
  </tr>
</table>

<details>
<summary><b>Tout ce que chaque outil sait faire</b></summary>

<br>

| Outil | En détail |
| --- | --- |
| **Logo 3D** | SVG, PNG, WebP ou JPG (un fond uni est retiré tout seul), 15 finitions, 4 lumières, 10 animations, halo et ombre |
| **Bannière** | Profil, serveur, invitation, événement et embed, séquence de caméra, texte 3D, lueurs, éclairs, aperçu dans Discord |
| **Icône de rôle** | Formes, dégradés, contour, 1 512 symboles, export PNG |
| **Message** | Composants V2 ou embed classique, JSON, discord.js, webhook, modèles, lien de partage |
| **Texte coloré** | Blocs ANSI avec couleur, fond, gras et souligné |
| **Polices** | Mise en forme Discord et 21 styles Unicode |
| **Dates** | Tous les formats d'horodatage Discord, avec aperçu |
| **Invitation** | Permissions par famille et lien prêt à copier |
| **Images** | Depuis des emojis collés, un lien d'invitation, un bot ou du JSON, un par un ou en ZIP |

**Formats d'export du studio 3D :** MP4, WebM transparent, PNG, suite de PNG, et GIF ajusté aux limites de Discord (message, avatar, emoji, sticker).

</details>

<br>

## Et mes données ?

- Tes images et tes logos sont traités **sur ton appareil** et ne sont pas envoyés.
- Pas de compte, pas de cookie, pas de publicité.
- Le site ne demande **jamais** le token de ton compte Discord. Le token d'un bot ou l'adresse d'un webhook ne part que vers Discord, et n'est pas enregistré.

Le détail est dans les [mentions légales](https://zhaak63.github.io/studio-3d/#mentions).

<br>

<details>
<summary><b>Pour les curieux : comment c'est fait</b></summary>

<br>

Du HTML, du CSS et des modules JavaScript. Il n'y a rien à compiler, et les bibliothèques sont dans `vendor/`.

| Fichier | Rôle |
| --- | --- |
| `js/contour.js` | Lit le logo et trace ses contours |
| `js/scene.js` | Matières, lumières, animations |
| `js/cinema.js` | Plans de caméra, lueurs et effets |
| `js/banniere.js` | Formats, textes et décors des bannières |
| `js/export.js` | Création des vidéos, GIF et PNG |
| `js/app.js` | Interface du studio 3D |
| `js/outils.js` | Les sept outils Discord |
| `js/onglets.js` | Accueil et navigation |

Pour le lancer chez toi :

```bash
python3 -m http.server
```

Puis ouvre http://localhost:8000.

Le studio repose sur [three.js](https://threejs.org), [Mediabunny](https://mediabunny.dev), [gifenc](https://github.com/mattdesl/gifenc), [fflate](https://github.com/101arrowz/fflate) et les icônes [Phosphor](https://phosphoricons.com). Leurs licences sont dans [`LICENCES.txt`](LICENCES.txt).

</details>

<br>

<div align="center">

Fait par **Zhaak** · [hugoprch.fr](https://hugoprch.fr) · [Wumi, mon bot Discord](https://wumi.fr)

<sub>© 2026 Zhaak. Le code est consultable, mais demande-moi avant de le réutiliser.<br>
Site indépendant, non affilié à Discord.</sub>

</div>

/**
 * LES OUTILS DISCORD : icone de role, message, texte colore, polices, dates,
 * invitation de bot, images d'un serveur. Portes depuis Aesthetic Creators,
 * de Zhaak (github.com/Zhaak63/Role-Icon-Downloader). Charge seulement a la
 * premiere visite d'un de ces onglets. Tous les id commencent par « o- ».
 */
const API = "https://discord.com/api/v10";
const T = {
 "title": "Téléchargeur d’icônes de rôles Discord",
 "what": "Que veux-tu télécharger ?",
 "optRoles": "Icônes de rôles",
 "optEmojis": "Emojis du serveur",
 "optStickers": "Stickers du serveur",
 "loadGuilds": "Charger les serveurs",
 "server": "Serveur",
 "show": "Afficher",
 "h3": "Si le collage est bloqué, tape <code>allow pasting</code> puis appuie sur Entrée.",
 "copied": "Copié !",
 "copyFail": "Sélectionne le code et copie-le à la main",
 "parse": "Analyser le JSON",
 "all": "Tout sélectionner",
 "none": "Tout désélectionner",
 "dl": "Télécharger le ZIP",
 "size": "Taille (px) :",
 "previewTitle": "Aperçu",
 "eContent": "Message (au-dessus de l’embed)",
 "eColor": "Couleur",
 "eAname": "Nom de l’auteur",
 "eAurl": "Lien de l’auteur",
 "eAicon": "Icône de l’auteur (URL)",
 "eTitle": "Titre",
 "eUrl": "Lien du titre",
 "eDesc": "Description",
 "eThumb": "Miniature (URL)",
 "eImage": "Image (URL)",
 "eFooter": "Pied de page",
 "eFicon": "Icône du pied de page (URL)",
 "eTs": "Afficher la date d’envoi",
 "eFields": "Champs",
 "addField": "+ Ajouter un champ",
 "fName": "Nom du champ",
 "fVal": "Valeur",
 "fInline": "Sur la même ligne",
 "eButtons": "Boutons (liens)",
 "addBtn": "+ Ajouter un bouton",
 "bLabel": "Texte du bouton",
 "bUrl": "https://…",
 "remove": "Supprimer",
 "outJson": "JSON",
 "outJs": "discord.js",
 "copyOut": "Copier",
 "whTitle": "Envoyer avec un webhook",
 "whUrl": "URL du webhook",
 "whName": "Nom affiché (facultatif)",
 "whAvatar": "Avatar (URL, facultatif)",
 "whSend": "Envoyer le message",
 "whNote": "L’URL d’un webhook est secrète : elle n’est ni enregistrée ni envoyée ailleurs qu’à discord.com. En mode embed classique, les boutons ne sont pas envoyés par webhook ; en mode composants, seuls les boutons lien fonctionnent avec un webhook (les menus déroulants ne sont pas envoyés).",
 "whBad": "URL de webhook invalide.",
 "whOk": "Message envoyé !",
 "whFail": "Discord a refusé le message (erreur {s}) {m}",
 "whEmpty": "Ajoute au moins un message ou un embed.",
 "modeV2": "Composants (V2)",
 "modeCl": "Embed classique",
 "v2Note": "Les messages en composants V2 remplacent le texte simple et les embeds : tout est composé de blocs (40 composants et 4000 caractères de texte maximum).",
 "add_text": "+ Texte",
 "add_section": "+ Section",
 "add_sep": "+ Séparateur",
 "add_gallery": "+ Galerie",
 "add_buttons": "+ Boutons",
 "add_container": "+ Conteneur",
 "bk_text": "Texte",
 "bk_section": "Section",
 "bk_sep": "Séparateur",
 "bk_gallery": "Galerie d’images",
 "bk_buttons": "Boutons (liens)",
 "bk_container": "Conteneur",
 "textPh": "Texte (markdown : **gras**, # titre, -# petit…)",
 "accThumb": "Miniature à droite",
 "accButton": "Bouton lien à droite",
 "thumbUrl": "URL de la miniature",
 "divider": "Afficher une ligne",
 "spacingBig": "Grand espace",
 "galleryPh": "Une URL d’image par ligne (10 max)",
 "buttonsPh": "Un bouton par ligne : texte | https://lien (5 max)",
 "accent": "Couleur d’accent",
 "spoiler": "Spoiler (masqué)",
 "v2Count": "{c} composant(s) · {n} caractère(s) de texte",
 "v2Warn": "Limite dépassée (40 composants, 4000 caractères).",
 "tplTitle": "Modèles et partage",
 "tplLoad": "Charger",
 "tplDel": "Supprimer",
 "tplName": "Nom du modèle",
 "tplSave": "Enregistrer",
 "shareBtn": "Copier un lien de partage",
 "impTitle": "Importer du JSON",
 "impBtn": "Importer",
 "impBad": "JSON invalide.",
 "impNone": "Rien à importer dans ce JSON.",
 "impOk": "JSON importé.",
 "tplNeed": "Donne un nom au modèle.",
 "tplSaved": "Modèle enregistré dans ce navigateur.",
 "tplFail": "Impossible d’enregistrer (stockage bloqué).",
 "tplLoaded": "Modèle chargé.",
 "shCopied": "Lien copié ({n} caractères).",
 "shFail": "Impossible de créer le lien.",
 "shLoaded": "Message partagé chargé.",
 "shBad": "Lien de partage invalide.",
 "insHint": "Charge un serveur avec ton bot dans l’onglet Images pour insérer ici ses emojis et ses rôles.",
 "insTitle": "Insérer un emoji ou un rôle du serveur",
 "insRole": "Insérer un rôle…",
 "insNone": "Clique d’abord dans un champ de texte.",
 "add_select": "+ Menu déroulant",
 "bk_select": "Menu déroulant",
 "selStr": "Menu de choix (texte)",
 "selUser": "Choix d’utilisateurs",
 "selRole": "Choix de rôles",
 "selChan": "Choix de salons",
 "selPh": "Texte d’invite (placeholder)",
 "selId": "Identifiant (custom_id)",
 "selOpts": "Une option par ligne : libellé | valeur | description (25 max)",
 "icShape": "Forme",
 "shCircle": "Cercle",
 "shSquare": "Carré arrondi",
 "shHex": "Hexagone",
 "shShield": "Écu",
 "shStar": "Étoile",
 "icFill": "Couleur de fond",
 "icGrad": "Dégradé avec la couleur ci-dessous",
 "icBorder": "Couleur du contour",
 "icBorderW": "Épaisseur du contour",
 "icSymbol": "Lettres (facultatif)",
 "icSymColor": "Couleur du symbole",
 "icSymSize": "Taille du symbole",
 "icUpload": "Ou une image à la place du symbole",
 "icClear": "Retirer le symbole",
 "icExport": "Taille de l’export (px)",
 "icDownload": "Télécharger le PNG",
 "icRole": "Modérateur",
 "icNote": "Les icônes de rôles demandent un serveur au niveau 2 de boost, et Discord limite leur poids à environ 256 Ko.",
 "icBig": "Fichier trop lourd ({k} Ko) : la limite est d’environ 256 Ko.",
 "icOk": "{k} Ko : le poids est bon.",
 "icLib": "Bibliothèque d’icônes pleines (Phosphor)",
 "icSearch": "Rechercher : épée, couronne, feu, coeur…",
 "icLoadFail": "Impossible de charger cette icône. Vérifie ta connexion.",
 "icCount": "{n} symboles",
 "tsDate": "Date et heure",
 "tsZone": "Fuseau horaire de la date saisie",
 "tsNow": "Maintenant",
 "tsAuto": "(auto)",
 "tsInvalid": "Date invalide.",
 "tsInfo": "Valeur Unix : {e} · {u} UTC",
 "tsNote": "L’aperçu est affiché dans ton fuseau et ta langue ; sur Discord, chaque personne voit l’heure dans le sien. Le format relatif (R) se met à jour tout seul dans Discord.",
 "ts_t": "Heure courte",
 "ts_T": "Heure longue",
 "ts_d": "Date courte",
 "ts_D": "Date longue",
 "ts_f": "Date et heure",
 "ts_F": "Date complète et heure",
 "ts_R": "Relatif",
 "fmtIn": "Ton texte",
 "fmtPh": "Écris ton texte ici…",
 "fmtTool": "Mise en forme Discord",
 "fmtCopy": "Copier le texte",
 "fmtUni": "Polices Unicode",
 "fmtUniNote": "Ces polices sont de vrais caractères Unicode : elles se copient partout. Les lecteurs d’écran ne les lisent pas et certains caractères peuvent mal s’afficher selon l’appareil.",
 "fb_b": "Gras",
 "fb_i": "Italique",
 "fb_u": "Souligné",
 "fb_s": "Barré",
 "fb_sp": "Spoiler",
 "fb_c": "Code",
 "fb_cb": "Bloc de code",
 "fb_q": "Citation",
 "fb_h": "Titre",
 "fb_sm": "Petit texte",
 "fb_l": "Liste",
 "coSeg": "Morceau de texte",
 "coPh": "Ton texte",
 "coBold": "Gras",
 "coUnder": "Souligné",
 "coFg": "Couleur du texte",
 "coBgL": "Couleur de fond",
 "coAdd": "+ Ajouter un morceau",
 "coOut": "Code à copier",
 "coRef": "Table des codes ANSI",
 "coTip": "Astuce : sélectionne un mot (ou plusieurs) dans un texte, puis clique sur une couleur, le gras ou le souligné pour l’appliquer seulement à la sélection.",
 "icTrans": "Fond transparent (sans remplissage)",
 "coNote": "Discord affiche les couleurs ANSI sur ordinateur et sur le web ; sur mobile c’est peu fiable (le texte reste lisible, sans couleur). Copie le bloc avec le bouton sans le retaper : il contient un caractère invisible.",
 "icCredit": "Icônes pleines : <a href=\"https://phosphoricons.com\" target=\"_blank\" rel=\"noopener noreferrer\">Phosphor Icons</a> (licence MIT).",
 "naming": "Nom des fichiers :",
 "namName": "Nom",
 "namId": "ID",
 "namBoth": "Nom + ID",
 "searchPh": "Rechercher par nom…",
 "dlOne": "Télécharger cette image",
 "copyLink": "Copier le lien",
 "linkCopied": "Lien copié.",
 "optServer": "Icône et bannière du serveur",
 "noServer": "Ce serveur n’a ni icône, ni bannière, ni image d’invitation.",
 "foundServer": "{n} image(s) trouvée(s) sur « {g} ».",
 "needToken": "Colle d’abord le token de ton bot.",
 "loadingGuilds": "Chargement des serveurs…",
 "noGuilds": "Aucun serveur trouvé pour ce token.",
 "guildsFound": "{n} serveur(s) trouvé(s).",
 "loadingRoles": "Chargement…",
 "badJson": "JSON invalide : colle la réponse complète de l’API.",
 "noRolesField": "Aucun champ « roles » dans ces données.",
 "noEmojiField": "Aucun champ « emojis » dans ces données.",
 "foundRoles": "{n} icône(s) trouvée(s) sur « {g} ».",
 "foundEmojis": "{n} emoji(s) trouvé(s) sur « {g} ».",
 "noEmojis": "Ce serveur n’a aucun emoji personnalisé.",
 "noStickers": "Ce serveur n’a aucun sticker.",
 "foundStickers": "{n} sticker(s) trouvé(s) sur « {g} ».",
 "noStickerField": "Aucun champ « stickers » dans ces données.",
 "lottie": "{n} sticker(s) au format Lottie ignoré(s) : ils ne peuvent pas être convertis en image.",
 "jsonErr": "Discord a renvoyé une erreur : « {m} ».",
 "noRoleIcons": "Aucun rôle de ce serveur n’a d’icône image. Il faut le niveau 2 de boost pour en avoir.",
 "uniNote": "{n} rôle(s) utilisent un emoji standard au lieu d’une image (non téléchargeables) : {list}",
 "count": "{a} / {b} sélectionnée(s)",
 "pickOne": "Sélectionne au moins un élément.",
 "progress": "Téléchargement {i} / {n}…",
 "zipping": "Création du ZIP…",
 "dlFail": "Impossible de récupérer « {name} ».",
 "dlDone": "{n} fichier(s) téléchargé(s) dans le ZIP.",
 "eNet": "Impossible de contacter Discord. Vérifie ta connexion, ton VPN ou ton bloqueur de pub.",
 "invId": "Identifiant de l’application (Client ID)",
 "invIdHint": "Tu le trouves dans le portail développeur de Discord, page « General Information » de ton application.",
 "invScopes": "Portées (scopes)",
 "invGuild": "Serveur présélectionné (facultatif)",
 "invGuildPh": "Identifiant du serveur",
 "invPresets": "Préréglages",
 "invPNone": "Aucune",
 "invPBasic": "Basique",
 "invPMod": "Modération",
 "invPAdmin": "Administrateur",
 "invNum": "Valeur des permissions",
 "invNumHint": "Tu peux aussi coller un nombre pour cocher les permissions qui correspondent.",
 "invGeneral": "Général",
 "invMembers": "Membres",
 "invText": "Salons textuels",
 "invVoice": "Salons vocaux",
 "invEvents": "Événements",
 "invAdv": "Avancé",
 "invUrl": "Lien d’invitation",
 "invOpen": "Ouvrir le lien",
 "invNeedId": "Entre un identifiant d’application valide (17 à 20 chiffres).",
 "invNoScope": "Choisis au moins une portée.",
 "invAdminWarn": "L’administrateur donne toutes les permissions et ignore les restrictions des salons : évite-le pour un bot public.",
 "invNote": "Le lien est construit dans ton navigateur, rien n’est envoyé nulle part. Les noms des permissions sont ceux de Discord, en anglais.",
 "e401": "Token refusé par Discord : il est invalide ou expiré.",
 "e404": "Serveur introuvable. Vérifie que ton bot est bien dessus."
};
const HTML = `<section id="o-pg-icons" class="hidden">
    <div class="eb">
      <div class="panel">
        <label for="o-ic-shape" data-i="icShape"></label>
        <select id="o-ic-shape"><option value="circle" data-i="shCircle"></option><option value="square" data-i="shSquare"></option><option value="hex" data-i="shHex"></option><option value="shield" data-i="shShield"></option><option value="star" data-i="shStar"></option></select>
        <label for="o-ic-c1" data-i="icFill"></label>
        <input id="o-ic-c1" type="color" value="#7a35f2">
        <label class="chk"><input id="o-ic-tr" type="checkbox"><span data-i="icTrans"></span></label>
        <label class="chk"><input id="o-ic-grad" type="checkbox"><span data-i="icGrad"></span></label>
        <input id="o-ic-c2" type="color" value="#1b0b3d">
        <label for="o-ic-bc" data-i="icBorder"></label>
        <input id="o-ic-bc" type="color" value="#ffffff">
        <label for="o-ic-bw" data-i="icBorderW"></label>
        <input id="o-ic-bw" type="range" min="0" max="24" value="8">
        <label for="o-ic-q" data-i="icLib"></label>
        <input id="o-ic-q" type="text" data-p="icSearch" autocomplete="off">
        <div id="o-ic-grid" class="emg"></div>
        <div id="o-ic-count" class="hint"></div>
        <label for="o-ic-sym" data-i="icSymbol"></label>
        <input id="o-ic-sym" type="text" maxlength="3">
        
        <label for="o-ic-sc" data-i="icSymColor"></label>
        <input id="o-ic-sc" type="color" value="#ffffff">
        <label for="o-ic-sz" data-i="icSymSize"></label>
        <input id="o-ic-sz" type="range" min="30" max="100" value="58">
        <label for="o-ic-up" data-i="icUpload"></label>
        <input id="o-ic-up" type="file" accept="image/*">
        <button id="o-ic-clear" class="fant sm" type="button" data-i="icClear"></button>
      </div>
      <div>
        <div class="panel" style="text-align:center">
          <canvas id="o-ic-cv" width="256" height="256" class="cb" style="width:256px;max-width:100%"></canvas>
          <div class="rp"><canvas id="o-ic-mini" width="48" height="48"></canvas><b data-i="icRole"></b></div>
        </div>
        <div class="panel">
          <label for="o-ic-out" data-i="icExport"></label>
          <select id="o-ic-out"><option>64</option><option>128</option><option selected>256</option><option>512</option></select>
          <button id="o-ic-dl" type="button" data-i="icDownload"></button>
          <div id="o-ic-info" class="hint" style="margin-top:8px"></div>
          <p class="hint" data-i="icNote"></p>
          <p class="hint" data-i="icCredit"></p>
        </div>
      </div>
    </div>
  </section>
<section id="o-pg-embed" class="hidden">
    <div class="tabs">
      <button id="o-mV2" class="on" type="button" data-i="modeV2"></button>
      <button id="o-mCl" class="fant" type="button" data-i="modeCl"></button>
    </div>
    <div class="eb">
      <div>
        <div class="panel" id="o-toolPanel">
          <label data-i="tplTitle"></label>
          <div class="row"><select id="o-tplSel"></select><button id="o-tplLoad" class="fant" type="button" data-i="tplLoad"></button><button id="o-tplDel" class="fant" type="button" data-i="tplDel"></button></div>
          <div class="row"><input id="o-tplName" type="text" data-p="tplName"><button id="o-tplSave" type="button" data-i="tplSave"></button></div>
          <button id="o-shareBtn" class="fant" type="button" data-i="shareBtn"></button>
          <details><summary data-i="impTitle"></summary><textarea id="o-impTxt" spellcheck="false"></textarea><button id="o-impBtn" type="button" data-i="impBtn"></button></details>
          <div id="o-toolStatus" role="status"></div>
        </div>
        <div class="panel" id="o-insPanel"></div>
        <div class="panel hidden" id="o-efForm"></div>
        <div class="panel" id="o-cvForm">
          <p class="hint" data-i="v2Note"></p>
          <div id="o-cvList"></div>
          <div id="o-v2Stat" class="hint" style="margin-top:10px"></div>
        </div>
      </div>
      <div>
        <div class="panel"><label data-i="previewTitle"></label><div id="o-pv" class="pv"></div></div>
        <div class="panel">
          <div class="tabs">
            <button id="o-oJson" class="on" type="button" data-i="outJson"></button>
            <button id="o-oJs" class="fant" type="button" data-i="outJs"></button>
          </div>
          <pre id="o-eOut"></pre>
          <button id="o-eCopy" class="fant" type="button" data-i="copyOut"></button>
        </div>
        <div class="panel">
          <label data-i="whTitle"></label>
          <label for="o-e-wh" data-i="whUrl"></label>
          <input id="o-e-wh" type="password" autocomplete="off">
          <label for="o-e-uname" data-i="whName"></label>
          <input id="o-e-uname" type="text">
          <label for="o-e-uavatar" data-i="whAvatar"></label>
          <input id="o-e-uavatar" type="text">
          <button id="o-eSend" type="button" data-i="whSend"></button>
          <div id="o-eStatus" role="status"></div>
          <p class="hint" data-i="whNote" style="margin-top:8px"></p>
        </div>
      </div>
    </div>
  </section>
<section id="o-pg-colored" class="hidden">
    <div class="eb">
      <div class="panel">
        <p class="hint" data-i="coTip"></p>
        <div id="o-coList"></div>
        <div class="addbar"><button id="o-coAdd" class="fant sm" type="button" data-i="coAdd"></button></div>
      </div>
      <div>
        <div class="panel"><label data-i="previewTitle"></label><div id="o-coPv" class="ansi"></div></div>
        <div class="panel">
          <label data-i="coOut"></label>
          <pre id="o-coOut"></pre>
          <div class="bar"><button id="o-coCopy" type="button" data-i="copyOut"></button><span class="count" id="o-coLen"></span></div>
          <p class="hint" data-i="coNote"></p>
          <details><summary data-i="coRef"></summary><div id="o-coRefBody"></div></details>
        </div>
      </div>
    </div>
  </section>
<section id="o-pg-textfmt" class="hidden">
    <div class="eb">
      <div class="panel">
        <label for="o-ft-in" data-i="fmtIn"></label>
        <textarea id="o-ft-in" rows="5" data-p="fmtPh">Salut Discord</textarea>
        <label data-i="fmtTool"></label>
        <div class="addbar" id="o-ft-bar"></div>
        <label data-i="previewTitle"></label>
        <div id="o-ft-pv" class="pv"></div>
        <button id="o-ft-copy" type="button" data-i="fmtCopy" style="margin-top:10px"></button>
      </div>
      <div class="panel">
        <label data-i="fmtUni"></label>
        <div id="o-ft-list"></div>
        <p class="hint" data-i="fmtUniNote"></p>
      </div>
    </div>
  </section>
<section id="o-pg-timestamps" class="hidden">
    <div class="eb">
      <div class="panel">
        <label for="o-ts-dt" data-i="tsDate"></label>
        <input id="o-ts-dt" type="datetime-local">
        <label for="o-ts-tz" data-i="tsZone"></label>
        <select id="o-ts-tz"></select>
        <button id="o-ts-now" class="fant" type="button" data-i="tsNow"></button>
        <p class="hint" id="o-ts-info" style="margin-top:12px"></p>
        <p class="hint" data-i="tsNote"></p>
      </div>
      <div class="panel"><div id="o-ts-list"></div></div>
    </div>
  </section>
<section id="o-pg-invite" class="hidden">
    <div class="eb">
      <div>
        <div class="panel">
          <label for="o-inv-id" data-i="invId"></label>
          <input id="o-inv-id" type="text" inputmode="numeric" autocomplete="off">
          <p class="hint" data-i="invIdHint"></p>
          <label data-i="invScopes"></label>
          <label class="chk"><input id="o-inv-s1" type="checkbox" checked><span>bot</span></label>
          <label class="chk"><input id="o-inv-s2" type="checkbox" checked><span>applications.commands</span></label>
          <label for="o-inv-gid" data-i="invGuild"></label>
          <input id="o-inv-gid" type="text" inputmode="numeric" data-p="invGuildPh" autocomplete="off">
          <label data-i="invPresets"></label>
          <div class="addbar" id="o-inv-presets"></div>
          <label for="o-inv-num" data-i="invNum"></label>
          <input id="o-inv-num" type="text" inputmode="numeric" value="0" autocomplete="off">
          <p class="hint" data-i="invNumHint"></p>
        </div>
        <div class="panel invout">
          <label data-i="invUrl"></label>
          <code id="o-inv-url"></code>
          <div class="inv-row"><button id="o-inv-copy" type="button" data-i="copyOut"></button><a id="o-inv-open" class="bt off" target="_blank" rel="noopener noreferrer" data-i="invOpen"></a></div>
          <p class="hint" id="o-inv-msg" style="margin-top:12px"></p>
          <p class="hint" data-i="invNote"></p>
        </div>
      </div>
      <div class="panel"><div id="o-inv-perms"></div></div>
    </div>
  </section>
<section id="o-pg-download" class="hidden">

  <div class="panel">
    <label>D’où viennent les images ?</label>
    <div class="tabs quatre" id="o-sources"><button class="on" type="button" data-s="Emojis">Emojis collés</button><button type="button" data-s="Lien">Lien d’invitation</button><button type="button" data-s="Bot">Avec mon bot</button><button type="button" data-s="Json">JSON</button></div>
    <div id="o-srcEmojis"><p class="hint">Colle des emojis copiés depuis Discord, ou leurs identifiants. Pour copier un emoji, écris <code>\\</code> juste devant, envoie le message et copie le résultat.</p>
      <textarea id="o-colle" rows="4" spellcheck="false" placeholder="&lt;:coeur:123456789012345678&gt; &lt;a:danse:234567890123456789&gt;"></textarea><button id="o-lireColle" type="button">Afficher les images</button></div>
    <div id="o-srcLien" class="hidden"><p class="hint">Récupère l’icône, la bannière et l’image d’invitation d’un serveur à partir de son lien. Aucun compte demandé.</p>
      <div class="row"><input id="o-lien" type="text" placeholder="discord.gg/zhaak" autocomplete="off" aria-label="Lien d’invitation"><button id="o-lireLien" type="button">Chercher</button></div></div>
    <div id="o-srcBot" class="hidden"><p class="hint">Pour les icônes de rôles, tous les emojis et les stickers. Ton bot doit être sur le serveur. Son token reste dans cette page, n’est envoyé qu’à discord.com et n’est jamais enregistré.</p>
      <label for="o-token">Token du bot</label><div class="row"><input id="o-token" type="password" autocomplete="off"><button id="o-loadGuilds" type="button" data-i="loadGuilds"></button></div>
      <div id="o-guildBox" class="hidden"><label data-i="server"></label><input type="hidden" id="o-guild"><div id="o-guildList" class="glist" role="listbox"></div><button id="o-loadRoles" type="button" data-i="show"></button></div></div>
    <div id="o-srcJson" class="hidden"><p class="hint">Colle la réponse de l’API Discord pour un serveur (<code>GET /guilds/ID</code>), par exemple récupérée par ton bot.</p>
      <textarea id="o-json" rows="4" placeholder='{"id":"...","name":"...","roles":[...]}' spellcheck="false" aria-label="JSON du serveur"></textarea><button id="o-parse" type="button" data-i="parse"></button></div>
    <div id="o-quoi" class="hidden"><label for="o-type" data-i="what"></label><select id="o-type"><option value="roles" data-i="optRoles"></option><option value="emojis" data-i="optEmojis"></option><option value="stickers" data-i="optStickers"></option><option value="server" data-i="optServer"></option></select></div>
  </div>

  <div id="o-status" role="status"></div>

  <div id="o-result" class="panel hidden">
    <div class="bar">
      <button id="o-all" class="fant" type="button" data-i="all"></button>
      <button id="o-none" class="fant" type="button" data-i="none"></button>
      <label for="o-size" data-i="size"></label>
      <select id="o-size"><option>64</option><option>128</option><option>256</option><option selected>512</option><option>1024</option></select>
      <label for="o-naming" data-i="naming"></label>
      <select id="o-naming"><option value="name" data-i="namName"></option><option value="id" data-i="namId"></option><option value="both" data-i="namBoth"></option></select>
      <button id="o-dl" type="button" data-i="dl"></button>
      <span class="count" id="o-count"></span>
    </div>
    <div id="o-prog" class="prog hidden"><div id="o-fill"></div></div>
    <input id="o-search" class="search" type="search" data-p="searchPh">
    <div class="grid" id="o-grid"></div>
    <p class="hint" id="o-emojiNote" style="margin-top:14px"></p>
  </div>

  </section>
`;
const racine = document.getElementById("outils-corps");
racine.innerHTML = HTML;
const $ = (id) => document.getElementById("o-" + id);
const t = (k, v = {}) => (T[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
let guildName = "serveur", roles = [], lastGuild = null;
function say(msg, cls = "") { const s = $("status"); s.textContent = msg; s.className = cls; }
function tr(root = racine) {
  root.querySelectorAll("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  root.querySelectorAll("[data-p]").forEach((e) => { e.placeholder = t(e.dataset.p); e.setAttribute("aria-label", t(e.dataset.p)); });
}
/** Dans claude.ai les telechargements passent par la page hote ; ailleurs, un lien suffit. */
async function enregistrer(blob, nom) {
  const d = await self.claude?.use?.("downloads").catch(() => null);
  if (d) return d.save({ filename: nom, data: blob });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ---------- Images d'un serveur ---------- */
async function api(path, auth) {
  let r;
  try { r = await fetch(API + path, auth ? { headers: { Authorization: "Bot " + $("token").value.trim().replace(/^"|"$/g, "").replace(/^Bot\s+/i, "") } } : {}); }
  catch (e) { throw new Error(t("eNet")); }
  if (!r.ok) {
    let wait = 0;
    if (r.status === 429) { try { wait = Math.ceil((await r.json()).retry_after || 0); } catch (e) { /* delai inconnu */ } }
    throw new Error(!auth && r.status === 404 ? "Cette invitation n’existe pas ou a expiré." : r.status === 429 ? t("e429", { s: wait || 5 }) : r.status >= 500 ? t("e5xx", { s: r.status }) : T["e" + r.status] ?? t("eOther", { s: r.status }));
  }
  return r.json();
}
let source = "Emojis";
$("sources").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return; source = b.dataset.s; if (source === "Bot" || source === "Json") $("type").value = "roles";
  for (const x of $("sources").children) { x.classList.toggle("on", x === b); $("src" + x.dataset.s).classList.toggle("hidden", x !== b); }
  $("quoi").classList.toggle("hidden", !["Bot", "Json"].includes(source)); $("result").classList.add("hidden"); say("");
};
$("lireColle").onclick = () => {
  const txt = $("colle").value, vus = new Map();
  for (const m of txt.matchAll(/<(a?):(\w+):(\d{17,20})>/g)) vus.set(m[3], { id: m[3], name: m[2], animated: m[1] === "a" });
  for (const m of txt.matchAll(/emojis\/(\d{17,20})\.(gif)?/g)) if (!vus.has(m[1])) vus.set(m[1], { id: m[1], name: m[1], animated: m[2] === "gif" });
  for (const m of txt.replace(/<a?:\w+:\d+>|\S*emojis\/\S*/g, " ").matchAll(/\b\d{17,20}\b/g)) if (!vus.has(m[0])) vus.set(m[0], { id: m[0], name: m[0], animated: false });
  if (!vus.size) return say("Je ne trouve aucun emoji personnalisé dans ce texte.", "err");
  $("type").value = "emojis"; const avant = lastGuild; lastGuild = { name: "discord", emojis: [...vus.values()] }; $("search").value = ""; build(); lastGuild = avant;
};
$("lireLien").onclick = async () => {
  const code = $("lien").value.trim().replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop();
  if (!/^[\w-]{2,64}$/.test(code)) return say("Colle un lien comme discord.gg/zhaak.", "err");
  say("Recherche…");
  try { const g = (await api("/invites/" + encodeURIComponent(code))).guild; if (!g) throw new Error("Ce lien ne mène pas à un serveur."); $("type").value = "server"; const avant = lastGuild; lastGuild = g; $("search").value = ""; build(); lastGuild = avant; }
  catch (e) { say(e.message, "err"); }
};
$("lien").onkeydown = (e) => { if (e.key === "Enter") $("lireLien").click(); };

function pick(id) {
  $("guild").value = id;
  document.querySelectorAll("#o-guildList .g").forEach(b => {
    const on = b.dataset.id === id;
    b.classList.toggle("sel", on);
    b.setAttribute("aria-selected", on);
  });
}


$("loadGuilds").onclick = async () => {
  if (!$("token").value.trim()) return say(t("needToken"), "err");
  say(t("loadingGuilds"));
  try {
    const guilds = await api("/users/@me/guilds", true);
    if (!guilds.length) return say(t("noGuilds"), "err");
    const list = $("guildList");
    list.innerHTML = "";
    guilds.forEach((g, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "g"; b.dataset.id = g.id; b.setAttribute("role", "option");
      let ic;
      if (g.icon) {
        ic = document.createElement("img");
        ic.src = `https://cdn.discordapp.com/icons/${g.id}/${g.icon}.png?size=64`;
        ic.alt = ""; ic.loading = "lazy";
      } else {
        ic = document.createElement("span");
        ic.className = "ph";
        ic.textContent = g.name.split(/\s+/).map(w => w[0] || "").join("").slice(0, 3);
      }
      const nm = document.createElement("span");
      nm.className = "nm"; nm.textContent = g.name;
      b.append(ic, nm);
      b.onclick = () => pick(g.id);
      list.append(b);
      if (i === 0) pick(g.id);
    });
    $("guildBox").classList.remove("hidden");
    say(t("guildsFound", { n: guilds.length }), "ok");
  } catch (e) { say(e.message, "err"); }
};

$("loadRoles").onclick = async () => {
  say(t("loadingRoles"));
  try { show(await api("/guilds/" + $("guild").value, true)); }
  catch (e) { say(e.message, "err"); }
};


$("parse").onclick = () => {
  let g;
  try { g = JSON.parse($("json").value); } catch (e) { return say(t("badJson"), "err"); }
  if (g && g.message && !g.roles && !g.emojis) return say(t("jsonErr", { m: g.message }), "err");
  show(g);
};

function show(guild) { lastGuild = guild; $("search").value = ""; build(); }
$("type").onchange = () => { $("search").value = ""; if (lastGuild) build(); };

function build() {
  const guild = lastGuild, type = $("type").value, emojis = type === "emojis", stickers = type === "stickers";
  guildName = guild.name || "server";
  let unicode = [], lottie = 0;
  if (type === "server") {
    const mk = (folder, hash, label) => { if (!hash) return null; const ext = hash.startsWith("a_") ? "gif" : "png"; return { id: label, name: label, sel: true, ext, url: z => `https://cdn.discordapp.com/${folder}/${guild.id}/${hash}.${ext}?size=${z}` }; };
    roles = [mk("icons", guild.icon, "icon"), mk("banners", guild.banner, "banner"), mk("splashes", guild.splash, "invite-splash")].filter(Boolean);
  } else if (stickers) {
    if (!Array.isArray(guild.stickers)) return say(t("noStickerField"), "err");
    const ok = guild.stickers.filter(x => x.format_type !== 3);
    lottie = guild.stickers.length - ok.length;
    roles = ok.map(x => { const ext = x.format_type === 4 ? "gif" : "png"; return { id: x.id, name: x.name, sel: true, ext, url: z => `https://cdn.discordapp.com/stickers/${x.id}.${ext}?size=${z}` }; });
  } else if (emojis) {
    if (!Array.isArray(guild.emojis)) return say(t("noEmojiField"), "err");
    roles = guild.emojis.map(e => {
      const ext = e.animated ? "gif" : "png";
      return { id: e.id, name: e.name, sel: true, ext, url: s => `https://cdn.discordapp.com/emojis/${e.id}.${ext}?size=${s}` };
    });
  } else {
    if (!Array.isArray(guild.roles)) return say(t("noRolesField"), "err");
    roles = guild.roles.filter(r => r.icon).map(r => ({ id: r.id, name: r.name, sel: true, ext: "png", url: s => `https://cdn.discordapp.com/role-icons/${r.id}/${r.icon}.png?size=${s}` }));
    unicode = guild.roles.filter(r => !r.icon && r.unicode_emoji);
  }
  $("emojiNote").textContent = unicode.length ? t("uniNote", { n: unicode.length, list: unicode.map(r => r.unicode_emoji + " " + r.name).join(", ") }) : (lottie ? t("lottie", { n: lottie }) : "");
  if (!roles.length) {
    $("result").classList.add("hidden");
    return say(type === "server" ? t("noServer") : stickers ? t("noStickers") : emojis ? t("noEmojis") : t("noRoleIcons"), "err");
  }
  say(t(type === "server" ? "foundServer" : stickers ? "foundStickers" : emojis ? "foundEmojis" : "foundRoles", { n: roles.length, g: guildName }), "ok");
  render();
  $("result").classList.remove("hidden");
}

function render() {
  const grid = $("grid");
  grid.innerHTML = "";
  const q = $("search").value.trim().toLowerCase();
  roles.forEach(r => {
    if (q && !r.name.toLowerCase().includes(q)) return;
    const el = document.createElement("label");
    el.className = "role" + (r.sel ? " sel" : "");
    const cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = r.sel;
    cb.onchange = () => { r.sel = cb.checked; el.classList.toggle("sel", r.sel); count(); };
    const img = document.createElement("img");
    img.src = r.url(128); img.alt = ""; img.loading = "lazy";
    const name = document.createElement("span");
    name.textContent = r.name;
    const acts = document.createElement("div");
    acts.className = "acts";
    const one = document.createElement("button");
    one.type = "button"; one.className = "fant"; one.textContent = "Image"; one.title = t("dlOne");
    one.onclick = e => { e.preventDefault(); e.stopPropagation(); downloadOne(r); };
    const link = document.createElement("button");
    link.type = "button"; link.className = "fant"; link.textContent = "Lien"; link.title = t("copyLink");
    link.onclick = async e => {
      e.preventDefault(); e.stopPropagation();
      const u = r.url($("size").value);
      try { await navigator.clipboard.writeText(u); say(t("linkCopied"), "ok"); } catch (err) { say(u); }
    };
    acts.append(one, link);
    el.append(cb, img, name, acts);
    grid.append(el);
  });
  count();
}
function count() { $("count").textContent = t("count", { a: roles.filter(r => r.sel).length, b: roles.length }); }
const vis = r => { const q = $("search").value.trim().toLowerCase(); return !q || r.name.toLowerCase().includes(q); };
$("all").onclick = () => { roles.filter(vis).forEach(r => r.sel = true); render(); };
$("none").onclick = () => { roles.filter(vis).forEach(r => r.sel = false); render(); };
$("search").oninput = render;


const clean = s => s.replace(/[\\/:*?"<>|]+/g, "_").trim() || "file";

$("dl").onclick = async () => {
  const picked = roles.filter(r => r.sel);
  if (!picked.length) return say(t("pickOne"), "err");
  $("dl").disabled = true;
  try {
    const fichiers = {}, used = {}, size = $("size").value;
    let done = 0, next = 0;
    $("prog").classList.remove("hidden"); $("fill").style.width = "0";
    say(t("progress", { i: 0, n: picked.length }));
    const worker = async () => {
      while (next < picked.length) {
        const r = picked[next++];
        let res;
        try { res = await fetch(r.url(size)); } catch (e) { throw new Error(t("dlFail", { name: r.name })); }
        if (!res.ok) throw new Error(t("dlFail", { name: r.name }));
        let base = fileBase(r);
        used[base] = (used[base] || 0) + 1;
        if (used[base] > 1) base += "_" + r.id;
        fichiers[base + "." + r.ext] = [new Uint8Array(await res.arrayBuffer()), { level: 0 }];
        done++;
        $("fill").style.width = (done / picked.length * 100) + "%";
        say(t("progress", { i: done, n: picked.length }));
      }
    };
    await Promise.all(Array.from({ length: Math.min(6, picked.length) }, worker));
    say(t("zipping"));
    const { zip } = await import("../vendor/export.js");
    const blob = await new Promise((ok, non) => zip(fichiers, (er, d) => er ? non(er) : ok(new Blob([d], { type: "application/zip" }))));
    await enregistrer(blob, clean(guildName) + "-" + ({ emojis: "emojis", stickers: "stickers", server: "images" }[$("type").value] || "icones-de-roles") + ".zip");
    say(t("dlDone", { n: picked.length }), "ok");
  } catch (e) { say(e.message, "err"); }
  $("dl").disabled = false;
};

function fileBase(r) {
  const n = $("naming").value;
  return n === "id" ? r.id : n === "both" ? clean(r.name) + "_" + r.id : clean(r.name);
}
async function downloadOne(r) {
  try {
    const res = await fetch(r.url($("size").value));
    if (!res.ok) throw new Error();
    await enregistrer(await res.blob(), fileBase(r) + "." + r.ext);
  } catch (e) { say(t("dlFail", { name: r.name }), "err"); }
}


/* ---------- Créateur d'embed ---------- */
const EF = [["content","eContent","ta"],["color","eColor","col"],["aname","eAname","in"],["aurl","eAurl","in"],["aicon","eAicon","in"],
  ["title","eTitle","in"],["url","eUrl","in"],["desc","eDesc","ta"],["thumb","eThumb","in"],["image","eImage","in"],["footer","eFooter","in"],["ficon","eFicon","in"]];
let outMode = "json";
const J = JSON.stringify;
const esc = x => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const okUrl = u => /^https?:\/\/[^\s"'<>]+$/i.test(u || "");
const pimg = (u, c) => okUrl(u) ? `<img class="${c}" src="${esc(u)}" alt="">` : "";
function md(x) {
  const inl = z => esc(z).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/&lt;@&amp;(\d+)&gt;/g, (_, id) => { const r = rl(id); return `<span class="mn"${r.c ? ` style="color:${r.c}"` : ""}>@${esc(r.n)}</span>`; })
    .replace(/&lt;@!?(\d+)&gt;/g, '<span class="mn">@membre</span>')
    .replace(/&lt;#(\d+)&gt;/g, '<span class="mn"># salon</span>')
    .replace(/&lt;(a?):(\w+):(\d+)&gt;/g, (_, a, n, id) => `<img class="emo" src="https://cdn.discordapp.com/emojis/${id}.${a ? "gif" : "png"}?size=48" alt=":${n}:">`)
    .replace(/@(everyone|here)/g, '<span class="mn">@$1</span>');
  return String(x).split("\n").map(l => {
    const m = l.match(/^(#{1,3}) (.+)$/), q = l.match(/^-# (.+)$/);
    return m ? `<div class="h${m[1].length}">${inl(m[2])}</div>` : q ? `<div class="sm2">${inl(q[1])}</div>` : `<div>${inl(l) || "&nbsp;"}</div>`;
  }).join("");
}

function buildEmbedForm() {
  const f = $("efForm");
  f.innerHTML = EF.map(([id, k, ty]) => `<label for="o-e-${id}" data-i="${k}"></label>` +
    (ty === "ta" ? `<textarea id="o-e-${id}" rows="${id === "desc" ? 5 : 3}"></textarea>` : ty === "col" ? `<input id="o-e-${id}" type="color" value="#7a35f2">` : `<input id="o-e-${id}" type="text">`)).join("") +
    `<label class="chk"><input id="o-e-ts" type="checkbox"><span data-i="eTs"></span></label>
     <label data-i="eFields"></label><div id="o-efFields"></div><button type="button" id="o-addField" class="fant" data-i="addField"></button>
     <label data-i="eButtons" style="margin-top:14px"></label><div id="o-efBtns"></div><button type="button" id="o-addBtn" class="fant" data-i="addBtn"></button>`;
  f.oninput = f.onchange = upd;
  $("addField").onclick = () => addRow("efFields", 25, `<input class="fn" type="text" data-p="fName"><textarea class="fv" rows="2" data-p="fVal"></textarea><label class="chk"><input class="fi" type="checkbox"><span data-i="fInline"></span></label>`);
  $("addBtn").onclick = () => addRow("efBtns", 5, `<input class="bl" type="text" data-p="bLabel"><input class="bu" type="text" data-p="bUrl">`);
}
function addRow(box, max, inner) {
  const c = $(box);
  if (c.children.length >= max) return;
  const d = document.createElement("div");
  d.className = "row2";
  d.innerHTML = inner + `<button type="button" class="fant rm" data-i="remove"></button>`;
  d.querySelector(".rm").onclick = () => { d.remove(); upd(); };
  c.append(d); tr(d); upd();
}

function getEmbed() {
  const v = id => $("e-" + id).value.trim();
  const e = { color: parseInt($("e-color").value.slice(1), 16) };
  if (v("title")) e.title = v("title");
  if (v("desc")) e.description = v("desc");
  if (v("url")) e.url = v("url");
  if (v("aname")) { e.author = { name: v("aname") }; if (v("aurl")) e.author.url = v("aurl"); if (v("aicon")) e.author.icon_url = v("aicon"); }
  if (v("thumb")) e.thumbnail = { url: v("thumb") };
  if (v("image")) e.image = { url: v("image") };
  if (v("footer")) { e.footer = { text: v("footer") }; if (v("ficon")) e.footer.icon_url = v("ficon"); }
  if ($("e-ts").checked) e.timestamp = new Date().toISOString();
  const fields = [...document.querySelectorAll("#o-efFields .row2")].map(r => ({ name: r.querySelector(".fn").value.trim(), value: r.querySelector(".fv").value.trim(), inline: r.querySelector(".fi").checked })).filter(x => x.name && x.value);
  if (fields.length) e.fields = fields;
  return e;
}
function getPayload(webhook) {
  const p = {};
  if ($("e-content").value.trim()) p.content = $("e-content").value;
  if (webhook) { if ($("e-uname").value.trim()) p.username = $("e-uname").value.trim(); if ($("e-uavatar").value.trim()) p.avatar_url = $("e-uavatar").value.trim(); }
  const e = getEmbed();
  if (Object.keys(e).length > 1) p.embeds = [e];
  const b = [...document.querySelectorAll("#o-efBtns .row2")].map(r => ({ label: r.querySelector(".bl").value.trim(), url: r.querySelector(".bu").value.trim() })).filter(x => x.label && okUrl(x.url));
  if (b.length && !webhook) p.components = [{ type: 1, components: b.map(x => ({ type: 2, style: 5, label: x.label, url: x.url })) }];
  return p;
}

function genJs(p) {
  const e = (p.embeds || [])[0], o = [];
  const L = ["const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');", ""];
  if (e) {
    L.push("const embed = new EmbedBuilder()", "  .setColor(0x" + e.color.toString(16).padStart(6, "0").toUpperCase() + ")");
    if (e.title) L.push("  .setTitle(" + J(e.title) + ")");
    if (e.url) L.push("  .setURL(" + J(e.url) + ")");
    if (e.author) L.push("  .setAuthor(" + J({ name: e.author.name, url: e.author.url, iconURL: e.author.icon_url }) + ")");
    if (e.description) L.push("  .setDescription(" + J(e.description) + ")");
    if (e.thumbnail) L.push("  .setThumbnail(" + J(e.thumbnail.url) + ")");
    if (e.image) L.push("  .setImage(" + J(e.image.url) + ")");
    if (e.fields) L.push("  .addFields(" + J(e.fields) + ")");
    if (e.footer) L.push("  .setFooter(" + J({ text: e.footer.text, iconURL: e.footer.icon_url }) + ")");
    if (e.timestamp) L.push("  .setTimestamp()");
    L[L.length - 1] += ";";
    L.push("");
  }
  if (p.components) {
    const bs = p.components[0].components;
    L.push("const row = new ActionRowBuilder().addComponents(");
    bs.forEach((b, i) => L.push("  new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel(" + J(b.label) + ").setURL(" + J(b.url) + ")" + (i < bs.length - 1 ? "," : "")));
    L.push(");", "");
  }
  if (p.content) o.push("content: " + J(p.content));
  if (e) o.push("embeds: [embed]");
  if (p.components) o.push("components: [row]");
  L.push("await channel.send({ " + o.join(", ") + " });");
  return L.join("\n");
}

function renderPreview(p) {
  const e = (p.embeds || [])[0];
  let h = p.content ? `<div>${md(p.content)}</div>` : "";
  if (e) {
    h += `<div class="pe" style="border-left-color:#${e.color.toString(16).padStart(6, "0")}${e.thumbnail ? ";padding-right:84px" : ""}">`;
    if (e.author) h += `<div class="pa">${pimg(e.author.icon_url, "")}${esc(e.author.name)}</div>`;
    if (e.title) h += `<div class="pt">${okUrl(e.url) ? `<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.title)}</a>` : esc(e.title)}</div>`;
    if (e.description) h += `<div>${md(e.description)}</div>`;
    if (e.fields) h += `<div class="pf">` + e.fields.map(x => `<div class="${x.inline ? "in" : ""}"><b>${esc(x.name)}</b>${md(x.value)}</div>`).join("") + `</div>`;
    if (e.thumbnail) h += pimg(e.thumbnail.url, "pth");
    if (e.image) h += pimg(e.image.url, "pi");
    if (e.footer || e.timestamp) h += `<div class="pfoot">${e.footer ? pimg(e.footer.icon_url, "") + esc(e.footer.text) : ""}${e.timestamp ? (e.footer ? " • " : "") + new Date().toLocaleString("fr-FR") : ""}</div>`;
    h += `</div>`;
  }
  if (p.components) h += `<div class="pb">` + p.components[0].components.map(b => `<span>${esc(b.label)} ↗</span>`).join("") + `</div>`;
  $("pv").innerHTML = h || `<span style="color:#949ba4">…</span>`;
}
function upd() {
  if (bMode === "v2") return updV2();
  const p = getPayload(false);
  renderPreview(p);
  $("eOut").textContent = outMode === "json" ? J(p, null, 2) : genJs(p);
}
function setOut(m) { outMode = m; $("oJson").className = m === "json" ? "on" : "fant"; $("oJs").className = m === "js" ? "on" : "fant"; upd(); }
$("oJson").onclick = () => setOut("json");
$("oJs").onclick = () => setOut("js");
$("eCopy").onclick = async () => {
  const b = $("eCopy");
  try { await navigator.clipboard.writeText($("eOut").textContent); b.textContent = t("copied"); } catch (e) { b.textContent = t("copyFail"); }
  setTimeout(() => b.textContent = t("copyOut"), 2000);
};
function eSay(m, c) { $("eStatus").textContent = m; $("eStatus").className = c || ""; }
$("eSend").onclick = async () => {
  const u = $("e-wh").value.trim(), p = bMode === "v2" ? v2Payload(true) : getPayload(true);
  if (!/^https:\/\/(discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(u)) return eSay(t("whBad"), "err");
  if (bMode === "v2" ? !p.components.length : (!p.content && !p.embeds)) return eSay(t("whEmpty"), "err");
  try {
    const r = await fetch(u + "?wait=true" + (bMode === "v2" ? "&with_components=true" : ""), { method: "POST", headers: { "Content-Type": "application/json" }, body: J(p) });
    if (r.ok) return eSay(t("whOk"), "ok");
    let m = ""; try { m = "- " + (await r.json()).message; } catch (e) {}
    eSay(t("whFail", { s: r.status, m }), "err");
  } catch (e) { eSay(t("eNet"), "err"); }
};

/* ---------- Composants V2 ---------- */
let bMode = "v2", v2Wh = false;
const KID = ["text", "section", "sep", "gallery", "buttons", "select"];
let V2 = [{ type: "container", color: "#7a35f2", spoiler: false, children: [{ type: "text", text: "## Bienvenue !\nÉcris ton texte ici." }] }];
const mkBlock = k => ({
  text: { type: "text", text: "" },
  section: { type: "section", text: "", acc: "thumb", url: "", label: "" },
  sep: { type: "sep", divider: true, big: false },
  gallery: { type: "gallery", urls: "" },
  buttons: { type: "buttons", lines: "" },
  select: { type: "select", kind: 3, ph: "", id: "menu_1", opts: "Option 1 | un | Premier choix\nOption 2 | deux" },
  container: { type: "container", color: "#7a35f2", spoiler: false, children: [] }
}[k]);

function mkInput(parent, obj, key, ty, ph) {
  const e = document.createElement(ty === "ta" ? "textarea" : "input");
  if (ty === "ta") e.rows = 3; else e.type = "text";
  e.value = obj[key]; e.dataset.p = ph;
  e.oninput = () => { obj[key] = e.value; upd(); };
  parent.append(e);
}
function mkCheck(parent, obj, key, lk) {
  const l = document.createElement("label"), e = document.createElement("input"), sp = document.createElement("span");
  l.className = "chk"; e.type = "checkbox"; e.checked = obj[key]; sp.dataset.i = lk;
  e.onchange = () => { obj[key] = e.checked; upd(); };
  l.append(e, sp); parent.append(l);
}
function mkBtn(txt, cls, fn, key) {
  const b = document.createElement("button");
  b.type = "button"; b.className = cls; if (key) b.dataset.i = key; else b.textContent = txt;
  b.onclick = fn; return b;
}
function addBar(list, top) {
  const bar = document.createElement("div");
  bar.className = "addbar";
  (top ? [...KID, "container"] : KID).forEach(k => bar.append(mkBtn("", "fant sm", () => { list.push(mkBlock(k)); formV2(); }, "add_" + k)));
  return bar;
}
function blockList(list, el) {
  list.forEach((b, i) => {
    const c = document.createElement("div"), h = document.createElement("div");
    c.className = "blk"; h.className = "bh";
    h.innerHTML = `<b data-i="bk_${b.type}"></b>`;
    const mv = (d, txt) => h.append(mkBtn(txt, "fant sm", () => { const j = i + d; if (j < 0 || j >= list.length) return; [list[i], list[j]] = [list[j], list[i]]; formV2(); }));
    mv(-1, "Monter"); mv(1, "Descendre");
    h.append(mkBtn("Retirer", "fant sm", () => { list.splice(i, 1); formV2(); }));
    c.append(h);
    if (b.type === "text") mkInput(c, b, "text", "ta", "textPh");
    if (b.type === "section") {
      mkInput(c, b, "text", "ta", "textPh");
      const sel = document.createElement("select");
      sel.innerHTML = `<option value="thumb" data-i="accThumb"></option><option value="button" data-i="accButton"></option>`;
      sel.value = b.acc; sel.onchange = () => { b.acc = sel.value; formV2(); };
      c.append(sel);
      if (b.acc === "button") mkInput(c, b, "label", "in", "bLabel");
      mkInput(c, b, "url", "in", b.acc === "thumb" ? "thumbUrl" : "bUrl");
    }
    if (b.type === "sep") { mkCheck(c, b, "divider", "divider"); mkCheck(c, b, "big", "spacingBig"); }
    if (b.type === "gallery") mkInput(c, b, "urls", "ta", "galleryPh");
    if (b.type === "buttons") mkInput(c, b, "lines", "ta", "buttonsPh");
    if (b.type === "select") {
      const sel = document.createElement("select");
      sel.innerHTML = `<option value="3" data-i="selStr"></option><option value="5" data-i="selUser"></option><option value="6" data-i="selRole"></option><option value="8" data-i="selChan"></option>`;
      sel.value = String(b.kind); sel.onchange = () => { b.kind = Number(sel.value); formV2(); };
      c.append(sel);
      mkInput(c, b, "ph", "in", "selPh");
      mkInput(c, b, "id", "in", "selId");
      if (Number(b.kind) === 3) mkInput(c, b, "opts", "ta", "selOpts");
    }
    if (b.type === "container") {
      const l = document.createElement("label"), col = document.createElement("input"), sp = document.createElement("span");
      l.className = "chk"; col.type = "color"; col.value = b.color; sp.dataset.i = "accent";
      col.oninput = () => { b.color = col.value; upd(); };
      l.append(sp, col); c.append(l);
      mkCheck(c, b, "spoiler", "spoiler");
      const sub = document.createElement("div");
      sub.className = "sub2";
      blockList(b.children, sub);
      sub.append(addBar(b.children, false));
      c.append(sub);
    }
    el.append(c);
  });
}
function formV2() {
  const root = $("cvList");
  root.innerHTML = "";
  blockList(V2, root);
  root.append(addBar(V2, true));
  tr(root); upd();
}

function v2Comp(b) {
  if (b.type === "text") return b.text.trim() ? { type: 10, content: b.text } : null;
  if (b.type === "section") {
    if (!b.text.trim()) return null;
    const acc = b.acc === "thumb" ? (okUrl(b.url) ? { type: 11, media: { url: b.url.trim() } } : null)
      : (b.label.trim() && okUrl(b.url) ? { type: 2, style: 5, label: b.label.trim(), url: b.url.trim() } : null);
    return acc ? { type: 9, components: [{ type: 10, content: b.text }], accessory: acc } : { type: 10, content: b.text };
  }
  if (b.type === "sep") return { type: 14, divider: b.divider, spacing: b.big ? 2 : 1 };
  if (b.type === "select") {
    if (v2Wh) return null;
    const sel = { type: Number(b.kind), custom_id: (b.id || "").trim() || "menu" };
    if (b.ph.trim()) sel.placeholder = b.ph.trim().slice(0, 150);
    if (sel.type === 3) {
      const opts = b.opts.split("\n").map(l => { const [a, v, ...d] = l.split("|"); return { label: (a || "").trim().slice(0, 100), value: (v || a || "").trim().slice(0, 100), description: d.join("|").trim().slice(0, 100) }; })
        .filter(o => o.label).slice(0, 25).map(o => o.description ? o : { label: o.label, value: o.value });
      if (!opts.length) return null;
      sel.options = opts;
    }
    return { type: 1, components: [sel] };
  }
  if (b.type === "gallery") {
    const items = b.urls.split("\n").map(x => x.trim()).filter(okUrl).slice(0, 10).map(u => ({ media: { url: u } }));
    return items.length ? { type: 12, items } : null;
  }
  if (b.type === "buttons") {
    const bs = b.lines.split("\n").map(l => { const [a, ...r] = l.split("|"); return { label: (a || "").trim(), url: r.join("|").trim() }; })
      .filter(x => x.label && okUrl(x.url)).slice(0, 5).map(x => ({ type: 2, style: 5, label: x.label, url: x.url }));
    return bs.length ? { type: 1, components: bs } : null;
  }
  if (b.type === "container") {
    const ch = b.children.map(v2Comp).filter(Boolean);
    return ch.length ? { type: 17, accent_color: parseInt(b.color.slice(1), 16), spoiler: b.spoiler, components: ch } : null;
  }
  return null;
}
function v2Payload(webhook) {
  v2Wh = !!webhook;
  const p = { flags: 32768, components: V2.map(v2Comp).filter(Boolean) };
  if (webhook) { if ($("e-uname").value.trim()) p.username = $("e-uname").value.trim(); if ($("e-uavatar").value.trim()) p.avatar_url = $("e-uavatar").value.trim(); }
  return p;
}
function v2Stats(list) {
  let c = 0, n = 0;
  const walk = a => a.forEach(x => { c++; if (x.type === 10) n += x.content.length; if (x.accessory) c++; if (x.components) walk(x.components); });
  walk(list);
  return { c, n };
}
function genV2(p) {
  return "const { MessageFlags } = require('discord.js'); // discord.js v14.19+\n\nawait channel.send({\n  flags: MessageFlags.IsComponentsV2,\n  components: " + J(p.components, null, 2).replace(/\n/g, "\n  ") + ",\n});";
}
function pv2(c) {
  if (c.type === 10) return md(c.content);
  if (c.type === 9) return `<div class="ps"><div>${md(c.components[0].content)}</div>` + (c.accessory.type === 11 ? pimg(c.accessory.media.url, "pth2") : `<span class="pbtn">${esc(c.accessory.label)} ↗</span>`) + `</div>`;
  if (c.type === 14) return `<hr class="${c.divider ? "" : "nd"}" style="margin:${c.spacing === 2 ? 14 : 6}px 0">`;
  if (c.type === 12) return `<div class="pg">${c.items.map(i => pimg(i.media.url, "")).join("")}</div>`;
  if (c.type === 1) { const f = c.components[0]; return f.type === 2 ? `<div class="pb">${c.components.map(b => `<span>${esc(b.label)} ↗</span>`).join("")}</div>` : `<div class="psel">${esc(f.placeholder || "…")} ▾</div>`; }
  if (c.type === 17) return `<div class="pe" style="border-left-color:#${c.accent_color.toString(16).padStart(6, "0")};max-width:none">${c.components.map(pv2).join("")}</div>`;
  return "";
}
function updV2() {
  const p = v2Payload(false), st = v2Stats(p.components), over = st.c > 40 || st.n > 4000;
  $("pv").innerHTML = p.components.map(pv2).join("") || `<span style="color:#949ba4">…</span>`;
  $("v2Stat").textContent = t("v2Count", { c: st.c, n: st.n }) + (over ? " · " + t("v2Warn") : "");
  $("v2Stat").style.color = over ? "var(--erreur)" : "";
  $("eOut").textContent = outMode === "json" ? J(p, null, 2) : genV2(p);
}
function setBuilder(m) {
  bMode = m;
  $("mV2").className = m === "v2" ? "on" : "fant";
  $("mCl").className = m === "cl" ? "on" : "fant";
  $("cvForm").classList.toggle("hidden", m !== "v2");
  $("efForm").classList.toggle("hidden", m === "v2");
  upd();
}
$("mV2").onclick = () => setBuilder("v2");
$("mCl").onclick = () => setBuilder("cl");

/* ---------- Import, modèles, partage, insertion ---------- */
let sharedDone = "", lastField = null;
function tSay(m, c) { $("toolStatus").textContent = m; $("toolStatus").className = c || ""; }
function rl(id) {
  const r = lastGuild && (lastGuild.roles || []).find(x => x.id === id);
  return r ? { n: r.name, c: r.color ? "#" + r.color.toString(16).padStart(6, "0") : "" } : { n: "rôle", c: "" };
}
const hex6 = n => "#" + (n == null ? 0x7a35f2 : n).toString(16).padStart(6, "0");
function fromComp(c) {
  if (c.type === 10) return { type: "text", text: c.content || "" };
  if (c.type === 9) {
    const a = c.accessory || {};
    return { type: "section", text: (c.components || []).map(x => x.content).join("\n"), acc: a.type === 2 ? "button" : "thumb", url: a.type === 2 ? a.url || "" : (a.media && a.media.url) || "", label: a.label || "" };
  }
  if (c.type === 14) return { type: "sep", divider: c.divider !== false, big: c.spacing === 2 };
  if (c.type === 12) return { type: "gallery", urls: (c.items || []).map(i => i.media && i.media.url).filter(Boolean).join("\n") };
  if ([3, 5, 6, 8].includes(c.type)) return { type: "select", kind: c.type, ph: c.placeholder || "", id: c.custom_id || "menu", opts: (c.options || []).map(o => [o.label, o.value, o.description || ""].join(" | ")).join("\n") };
  if (c.type === 1) {
    const f = (c.components || [])[0] || {};
    if ([3, 5, 6, 8].includes(f.type)) return fromComp(f);
    return { type: "buttons", lines: (c.components || []).filter(b => b.url).map(b => b.label + " | " + b.url).join("\n") };
  }
  if (c.type === 17) return { type: "container", color: hex6(c.accent_color), spoiler: !!c.spoiler, children: (c.components || []).map(fromComp).filter(Boolean) };
  return null;
}
function fillClassic(p) {
  const e = (p.embeds || [])[0] || {}, set = (id, v) => { $("e-" + id).value = v || ""; };
  set("content", p.content); set("title", e.title); set("url", e.url); set("desc", e.description);
  set("aname", e.author && e.author.name); set("aurl", e.author && e.author.url); set("aicon", e.author && e.author.icon_url);
  set("thumb", e.thumbnail && e.thumbnail.url); set("image", e.image && e.image.url);
  set("footer", e.footer && e.footer.text); set("ficon", e.footer && e.footer.icon_url);
  $("e-color").value = hex6(e.color); $("e-ts").checked = !!e.timestamp;
  $("efFields").innerHTML = ""; $("efBtns").innerHTML = "";
  (e.fields || []).forEach(f => { $("addField").click(); const r = $("efFields").lastElementChild; r.querySelector(".fn").value = f.name || ""; r.querySelector(".fv").value = f.value || ""; r.querySelector(".fi").checked = !!f.inline; });
  ((p.components && p.components[0] && p.components[0].components) || []).filter(b => b.url).forEach(b => { $("addBtn").click(); const r = $("efBtns").lastElementChild; r.querySelector(".bl").value = b.label || ""; r.querySelector(".bu").value = b.url || ""; });
}
const getState = () => ({ m: bMode, v2: V2, cl: getPayload(false) });
function applyState(st) {
  if (Array.isArray(st.v2)) V2 = st.v2;
  fillClassic(st.cl || {});
  formV2();
  setBuilder(st.m === "cl" ? "cl" : "v2");
}
function importJson(txt) {
  let d;
  try { d = JSON.parse(txt); } catch (e) { return tSay(t("impBad"), "err"); }
  if (Array.isArray(d)) d = { components: d };
  if (!d || typeof d !== "object") return tSay(t("impBad"), "err");
  const isV2 = (d.flags & 32768) || (d.components || []).some(c => c.type !== 1);
  if (d.embeds || (d.content && !isV2)) { fillClassic(d); setBuilder("cl"); }
  else if (Array.isArray(d.components) && d.components.length) { V2 = d.components.map(fromComp).filter(Boolean); formV2(); setBuilder("v2"); }
  else return tSay(t("impNone"), "err");
  tSay(t("impOk"), "ok");
}
$("impBtn").onclick = () => importJson($("impTxt").value);

const b64u = u => { let x = ""; u.forEach(c => x += String.fromCharCode(c)); return btoa(x).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64u = x => Uint8Array.from(atob(x.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
async function pack(o) {
  const raw = new TextEncoder().encode(J(o));
  if (typeof CompressionStream === "undefined") return "r." + b64u(raw);
  const r = new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw")));
  return "z." + b64u(new Uint8Array(await r.arrayBuffer()));
}
async function unpack(x) {
  const b = unb64u(x.slice(2));
  if (x.slice(0, 2) === "r.") return JSON.parse(new TextDecoder().decode(b));
  return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text());
}
async function loadShared() {
  const m = location.hash.match(/[#?&]d=([\w.\-]+)/);
  if (!m || m[1] === sharedDone) return;
  sharedDone = m[1];
  try { applyState(await unpack(m[1])); tSay(t("shLoaded"), "ok"); } catch (e) { tSay(t("shBad"), "err"); }
}
$("shareBtn").onclick = async () => {
  try {
    const l = location.origin + location.pathname + "#message?d=" + await pack(getState());
    await navigator.clipboard.writeText(l);
    tSay(t("shCopied", { n: l.length }), "ok");
  } catch (e) { tSay(t("shFail"), "err"); }
};

const TPL = "wk_templates";
const tplGet = () => { try { return JSON.parse(localStorage.getItem(TPL)) || {}; } catch (e) { return {}; } };
function tplList(sel) {
  const s2 = $("tplSel"); s2.innerHTML = "";
  Object.keys(tplGet()).forEach(k => { const o = document.createElement("option"); o.value = k; o.textContent = k; s2.append(o); });
  if (sel) s2.value = sel;
}
$("tplSave").onclick = () => {
  const n = $("tplName").value.trim();
  if (!n) return tSay(t("tplNeed"), "err");
  const o = tplGet(); o[n] = getState();
  try { localStorage.setItem(TPL, J(o)); tSay(t("tplSaved"), "ok"); } catch (e) { tSay(t("tplFail"), "err"); }
  tplList(n);
};
$("tplLoad").onclick = () => { const k = $("tplSel").value, o = tplGet(); if (o[k]) { applyState(o[k]); tSay(t("tplLoaded"), "ok"); } };
$("tplDel").onclick = () => { const k = $("tplSel").value, o = tplGet(); delete o[k]; try { localStorage.setItem(TPL, J(o)); } catch (e) {} tplList(); };

document.addEventListener("focusin", e => {
  const f = e.target;
  if (f.closest && f.closest("#o-efForm, #o-cvForm") && (f.tagName === "TEXTAREA" || (f.tagName === "INPUT" && f.type === "text"))) lastField = f;
});
function ins(txt) {
  const f = lastField;
  if (!f || !document.contains(f)) return tSay(t("insNone"), "err");
  f.setRangeText(txt, f.selectionStart, f.selectionEnd, "end");
  f.dispatchEvent(new Event("input", { bubbles: true }));
  f.focus();
}
function buildIns() {
  const el = $("insPanel");
  if (!lastGuild) { el.innerHTML = `<p class="hint" data-i="insHint" style="margin:0"></p>`; return tr(el); }
  el.innerHTML = `<label data-i="insTitle"></label>`;
  const g = document.createElement("div");
  g.className = "emg";
  (lastGuild.emojis || []).slice(0, 80).forEach(e => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "fant"; b.title = e.name;
    b.innerHTML = `<img src="https://cdn.discordapp.com/emojis/${e.id}.${e.animated ? "gif" : "png"}?size=32" alt="">`;
    b.onmousedown = ev => ev.preventDefault();
    b.onclick = () => ins(`<${e.animated ? "a" : ""}:${e.name}:${e.id}>`);
    g.append(b);
  });
  el.append(g);
  const sel = document.createElement("select");
  sel.innerHTML = `<option value="" data-i="insRole"></option>` + (lastGuild.roles || []).filter(r => r.name !== "@everyone").map(r => `<option value="${esc(r.id)}">${esc(r.name)}</option>`).join("");
  sel.onchange = () => { if (sel.value) ins(`<@&${sel.value}>`); sel.value = ""; };
  el.append(sel);
  tr(el);
}

/* ---------- Créateur d'icônes de rôles ---------- */
const IC = id => $("ic-" + id);
let icImg = null, icSvgText = "";
function icPath(c, sh, px, ins) {
  const r = px / 2, s = r - ins, w = px - 2 * ins;
  c.beginPath();
  if (sh === "circle") c.arc(r, r, s, 0, Math.PI * 2);
  else if (sh === "square") c.roundRect(ins, ins, w, w, px * 0.22);
  else if (sh === "hex") for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i - Math.PI / 2; c[i ? "lineTo" : "moveTo"](r + s * Math.cos(a), r + s * Math.sin(a)); }
  else if (sh === "star") for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, d = i % 2 ? s * 0.5 : s; c[i ? "lineTo" : "moveTo"](r + d * Math.cos(a), r + d * Math.sin(a)); }
  else {
    c.moveTo(r, ins); c.lineTo(px - ins, ins + w * 0.18); c.lineTo(px - ins, ins + w * 0.55);
    c.quadraticCurveTo(px - ins, ins + w * 0.9, r, px - ins); c.quadraticCurveTo(ins, ins + w * 0.9, ins, ins + w * 0.55); c.lineTo(ins, ins + w * 0.18);
  }
  c.closePath();
}
function drawIcon(cv, px) {
  cv.width = cv.height = px;
  const c = cv.getContext("2d"), k = px / 256, bw = Number(IC("bw").value) * k, r = px / 2;
  c.clearRect(0, 0, px, px);
  icPath(c, IC("shape").value, px, bw / 2 + k);
  const g = c.createLinearGradient(0, 0, px, px);
  g.addColorStop(0, IC("c1").value); g.addColorStop(1, IC("grad").checked ? IC("c2").value : IC("c1").value);
  if (!IC("tr").checked) { c.fillStyle = g; c.fill(); }
  if (bw > 0) { c.lineWidth = bw; c.lineJoin = "round"; c.strokeStyle = IC("bc").value; c.stroke(); }
  const sz = px * Number(IC("sz").value) / 100;
  if (icImg) {
    const sc = Math.min(sz / icImg.width, sz / icImg.height);
    c.drawImage(icImg, r - icImg.width * sc / 2, r - icImg.height * sc / 2, icImg.width * sc, icImg.height * sc);
  } else if (IC("sym").value) {
    c.font = `bold ${sz}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji","Segoe UI",sans-serif`;
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = IC("sc").value;
    c.fillText([...IC("sym").value].slice(0, 3).join(""), r, r + sz * 0.06);
  }
}
function icUpd() { drawIcon($("ic-cv"), 256); drawIcon($("ic-mini"), 48); }
["shape", "c1", "tr", "grad", "c2", "bc", "bw", "sz"].forEach(id => IC(id).oninput = IC(id).onchange = icUpd);
IC("sym").oninput = () => { icImg = null; icSvgText = ""; icUpd(); };
IC("sc").oninput = IC("sc").onchange = () => icSvgText ? icColorize() : icUpd();
IC("up").onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const i = new Image();
  i.onload = () => { icImg = i; icSvgText = ""; icUpd(); };
  i.src = URL.createObjectURL(f);
};
IC("clear").onclick = () => { icImg = null; icSvgText = ""; IC("up").value = ""; icUpd(); };

/* Bibliothèque Phosphor (style plein) */
let phData = null;
const PH_ALIAS = { epee: "sword", couronne: "crown", feu: "fire", coeur: "heart", etoile: "star", bouclier: "shield", eclair: "lightning", lune: "moon", soleil: "sun", fleur: "flower", cle: "key", cadeau: "gift", trophee: "trophy", musique: "music-note", jeu: "game-controller", diamant: "diamond", livre: "book", oeil: "eye", maison: "house", voiture: "car", avion: "airplane", chat: "cat", chien: "dog", poisson: "fish", arbre: "tree", feuille: "leaf", cloche: "bell", cadenas: "lock", ordinateur: "desktop", telephone: "phone", fusee: "rocket", crane: "skull", fantome: "fant", ampoule: "lightbulb", cible: "target", drapeau: "flag", medaille: "medal", utilisateur: "user", gens: "users", baguette: "magic-wand", engrenage: "gear", cafe: "coffee", gateau: "cake" };
let phNames = null, phTimer = 0;
async function phLoad() {
  phData ??= (await import("../vendor/phosphor.js")).default;
  return (phNames ??= Object.keys(phData));
}
const phSvg = (n, c = "currentColor", px = 256) => `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 256 256" fill="${c}">${phData[n][0] === "<" ? phData[n] : `<path d="${phData[n]}"/>`}</svg>`;
let phList = [], phShown = 0;
async function phGrid() {
  const raw = $("ic-q").value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
  const q = PH_ALIAS[raw] || raw, names = await phLoad(), g = $("ic-grid");
  const rang = n => n === q ? 0 : n.startsWith(q + "-") ? 1 : n.split("-").includes(q) ? 2 : 3;
  phList = names.filter(n => !q || n.includes(q)); if (q) phList.sort((a, b) => rang(a) - rang(b)); phShown = 0;
  g.innerHTML = ""; g.scrollTop = 0;
  $("ic-count").textContent = t("icCount", { n: phList.length });
  phMore();
}
function phMore() {
  const g = $("ic-grid");
  phList.slice(phShown, phShown + 240).forEach(n => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "fant"; b.title = n;
    b.setAttribute("aria-label", n); b.innerHTML = phSvg(n, "currentColor", 24); b.onclick = () => phPick(n); g.append(b);
  });
  phShown += 240;
}
$("ic-grid").addEventListener("scroll", () => { const g = $("ic-grid"); if (phShown < phList.length && g.scrollTop + g.clientHeight >= g.scrollHeight - 100) phMore(); });
$("ic-q").oninput = () => { clearTimeout(phTimer); phTimer = setTimeout(phGrid, 200); };
async function phPick(n) {
  try { await phLoad(); icSvgText = phSvg(n); IC("sym").value = ""; IC("up").value = ""; icColorize(); }
  catch (e) { IC("info").textContent = t("icLoadFail"); }
}
function icColorize() {
  const c = IC("sc").value;
  const svg = icSvgText.includes("currentColor") ? icSvgText.replace(/currentColor/g, c) : icSvgText.replace("<svg ", `<svg fill="${c}" `);
  const i = new Image();
  i.onload = () => { icImg = i; icUpd(); };
  i.src = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
}
IC("dl").onclick = () => {
  const px = Number(IC("out").value), cv = document.createElement("canvas");
  drawIcon(cv, px);
  cv.toBlob(b => {
    enregistrer(b, "icone-de-role-" + px + ".png").catch(() => null);
    const kb = Math.ceil(b.size / 1024);
    IC("info").textContent = t(kb > 256 ? "icBig" : "icOk", { k: kb });
  });
};

/* ---------- Texte coloré (ANSI) ---------- */
const CO_FG = [["30","#4f545c","Gris","Gray"],["31","#dc322f","Rouge","Red"],["32","#859900","Vert","Green"],["33","#b58900","Jaune","Yellow"],["34","#268bd2","Bleu","Blue"],["35","#d33682","Rose","Pink"],["36","#2aa198","Cyan","Cyan"],["37","#ffffff","Blanc","White"]];
const CO_BG = [["40","#002b36","Bleu nuit","Firefly"],["41","#cb4b16","Orange","Orange"],["42","#586e75","Bleu marbre","Marble"],["43","#657b83","Gris turquoise","Grayish teal"],["44","#839496","Gris","Gray"],["45","#6c71c4","Indigo","Indigo"],["46","#93a1a1","Gris clair","Light gray"],["47","#fdf6e3","Blanc","White"]];
let CO = [{ text: "Salut Discord", b: true, u: false, fg: "36", bg: "" }];

function coInput(parent, sg) {
  const e = document.createElement("textarea");
  e.rows = 2; e.value = sg.text; e.dataset.p = "coPh";
  e.oninput = () => { sg.text = e.value; coUpd(); };
  parent.append(e);
  return e;
}
function coMerge() {
  const out = [];
  CO.forEach(x => {
    const l = out[out.length - 1];
    if (l && l.b === x.b && l.u === x.u && l.fg === x.fg && l.bg === x.bg) l.text += x.text; else out.push({ ...x });
  });
  CO = out;
}
function coApply(i, ta, patch) {
  const sg = CO[i], a = ta.selectionStart, b = ta.selectionEnd;
  if (a !== b) {
    const mk = (txt, extra) => ({ ...sg, text: txt, ...extra }), parts = [];
    if (a > 0) parts.push(mk(sg.text.slice(0, a)));
    parts.push(mk(sg.text.slice(a, b), patch));
    if (b < sg.text.length) parts.push(mk(sg.text.slice(b)));
    CO.splice(i, 1, ...parts);
  } else Object.assign(sg, patch);
  coMerge(); coRender();
}
function coCheck(parent, sg, key, lk, ta, i) {
  const l = document.createElement("label"), e = document.createElement("input"), sp = document.createElement("span");
  l.className = "chk"; e.type = "checkbox"; e.checked = sg[key]; sp.dataset.i = lk;
  e.onchange = () => coApply(i, ta, { [key]: e.checked });
  l.append(e, sp); parent.append(l);
}
function coSwatches(sg, key, list, lk, ta, i) {
  const w = document.createElement("div"), l = document.createElement("label"), row = document.createElement("div");
  l.dataset.i = lk; row.className = "sw"; w.append(l);
  [["", "", "Aucune", "None"], ...list].forEach(([code, hex, fr2, en2]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "swb" + (sg[key] === code ? " sel" : ""); b.title = fr2;
    if (code) b.style.background = hex; else { b.textContent = "∅"; b.style.background = "transparent"; }
    b.onmousedown = e => e.preventDefault();
    b.onclick = () => coApply(i, ta, { [key]: code });
    row.append(b);
  });
  w.append(row);
  return w;
}
function coRender() {
  const root = $("coList");
  root.innerHTML = "";
  CO.forEach((sg, i) => {
    const c = document.createElement("div"), h = document.createElement("div");
    c.className = "blk"; h.className = "bh"; h.innerHTML = `<b data-i="coSeg"></b>`;
    const mv = (d, txt) => h.append(mkBtn(txt, "fant sm", () => { const j = i + d; if (j < 0 || j >= CO.length) return; [CO[i], CO[j]] = [CO[j], CO[i]]; coRender(); }));
    mv(-1, "Monter"); mv(1, "Descendre");
    h.append(mkBtn("Retirer", "fant sm", () => { if (CO.length > 1) { CO.splice(i, 1); coRender(); } }));
    c.append(h);
    const ta = coInput(c, sg);
    coCheck(c, sg, "b", "coBold", ta, i); coCheck(c, sg, "u", "coUnder", ta, i);
    c.append(coSwatches(sg, "fg", CO_FG, "coFg", ta, i), coSwatches(sg, "bg", CO_BG, "coBgL", ta, i));
    root.append(c);
  });
  const cell = x => x ? `<td><span class="dot" style="background:${x[1]}"></span>${x[0]} · ${x[2]}</td>` : "<td></td>";
  $("coRefBody").innerHTML = `<table class="rt"><tr><th data-i="coFg"></th><th data-i="coBgL"></th></tr>` + CO_FG.map((x, i) => `<tr>${cell(x)}${cell(CO_BG[i])}</tr>`).join("") + `</table>`;
  tr(root); tr($("coRefBody")); coUpd();
}
function coBuild() {
  const ESC = "\x1b";
  const body = CO.map(sg => {
    const c = [sg.b ? 1 : "", sg.u ? 4 : "", sg.fg, sg.bg].filter(Boolean).join(";");
    return c ? `${ESC}[${c}m${sg.text}${ESC}[0m` : sg.text;
  }).join("");
  return "```ansi\n" + body + "\n```";
}
function coUpd() {
  $("coPv").innerHTML = CO.map(sg => {
    const f = CO_FG.find(x => x[0] === sg.fg), b = CO_BG.find(x => x[0] === sg.bg), st = [];
    if (f) st.push("color:" + f[1]);
    if (b) st.push("background:" + b[1]);
    if (sg.b) st.push("font-weight:700");
    if (sg.u) st.push("text-decoration:underline");
    return `<span style="${st.join(";")}">${esc(sg.text)}</span>`;
  }).join("") || "…";
  const out = coBuild();
  $("coOut").textContent = out.replace(/\x1b/g, "␛");
  $("coLen").textContent = out.length + " / 2000";
  $("coLen").style.color = out.length > 2000 ? "var(--erreur)" : "";
}
$("coAdd").onclick = () => { CO.push({ text: "", b: false, u: false, fg: "", bg: "" }); coRender(); };
$("coCopy").onclick = async () => {
  const b = $("coCopy");
  try { await navigator.clipboard.writeText(coBuild()); b.textContent = t("copied"); } catch (e) { b.textContent = t("copyFail"); }
  setTimeout(() => b.textContent = t("copyOut"), 2000);
};

/* ---------- Timestamps ---------- */
const TS_STYLES = ["t", "T", "d", "D", "f", "F", "R"];
const tsLoc = () => "fr-FR";
function tsOffset(ms, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000) / 60000;
}
function tsEpoch(v, tz) {
  const m = (v || "").match(/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/);
  if (!m) return null;
  const utc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  let t = utc - tsOffset(utc, tz) * 60000;
  t = utc - tsOffset(t, tz) * 60000;
  return Math.floor(t / 1000);
}
function tsNowStr(tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
function tsFmt(st, e) {
  const d = new Date(e * 1000), loc = tsLoc();
  const o = { t: { timeStyle: "short" }, T: { timeStyle: "medium" }, d: { dateStyle: "short" }, D: { dateStyle: "long" }, f: { dateStyle: "long", timeStyle: "short" }, F: { dateStyle: "full", timeStyle: "short" } }[st];
  if (o) return new Intl.DateTimeFormat(loc, o).format(d);
  const diff = e - Date.now() / 1000, a = Math.abs(diff), rtf = new Intl.RelativeTimeFormat(loc, { numeric: "auto" });
  for (const [u, sec] of [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]]) if (a >= sec) return rtf.format(Math.round(diff / sec), u);
  return rtf.format(Math.round(diff), "second");
}
function tsUpd() {
  const box = $("ts-list"), e = tsEpoch($("ts-dt").value, $("ts-tz").value);
  box.innerHTML = "";
  if (e == null) { $("ts-info").textContent = t("tsInvalid"); return; }
  $("ts-info").textContent = t("tsInfo", { e, u: new Date(e * 1000).toISOString().slice(0, 16).replace("T", " ") });
  TS_STYLES.forEach(st => {
    const row = document.createElement("div"), nm = document.createElement("div"), pv = document.createElement("div"), code = document.createElement("code"), b = document.createElement("button");
    const txt = `<t:${e}:${st}>`;
    row.className = "tsr"; nm.className = "nm"; pv.className = "pvv";
    nm.textContent = t("ts_" + st) + " · " + st; pv.textContent = tsFmt(st, e); code.textContent = txt;
    b.type = "button"; b.className = "fant"; b.textContent = t("copyOut");
    b.onclick = async () => { try { await navigator.clipboard.writeText(txt); b.textContent = t("copied"); } catch (er) { b.textContent = t("copyFail"); } setTimeout(() => b.textContent = t("copyOut"), 1500); };
    row.append(nm, pv, code, b); box.append(row);
  });
}
function tsInit() {
  const sel = $("ts-tz"), br = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const all = Intl.supportedValuesOf ? Intl.supportedValuesOf("timeZone") : ["Europe/Paris", "Europe/London", "America/New_York", "America/Los_Angeles", "Asia/Tokyo", "Australia/Sydney"];
  [...new Set(["UTC", br, ...all])].forEach(z => { const o = document.createElement("option"); o.value = z; o.textContent = z === br ? z + " " + t("tsAuto") : z; sel.append(o); });
  sel.value = br; $("ts-dt").value = tsNowStr(br);
  $("ts-dt").oninput = tsUpd; sel.onchange = tsUpd;
  $("ts-now").onclick = () => { $("ts-dt").value = tsNowStr(sel.value); tsUpd(); };
}
tsInit();

/* ---------- Formateur de texte ---------- */
function ftBlock(up, lo, dg, ex) {
  const m = {};
  for (let i = 0; i < 26; i++) {
    if (up) m[String.fromCharCode(65 + i)] = String.fromCodePoint(up + i);
    if (lo) m[String.fromCharCode(97 + i)] = String.fromCodePoint(lo + i);
  }
  if (dg) for (let i = 0; i < 10; i++) m[String(i)] = String.fromCodePoint(dg + i);
  return Object.assign(m, ex || {});
}
const FT_SMALLCAPS = { a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ꜰ", g: "ɢ", h: "ʜ", i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ", p: "ᴘ", q: "ǫ", r: "ʀ", s: "ꜱ", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ" };
const FT_FLIP = { a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z", "?": "¿", "!": "¡", ".": "˙", ",": "'" };
const FT_CIRC = ftBlock(0x24B6, 0x24D0, 0, { 0: "⓪", 1: "①", 2: "②", 3: "③", 4: "④", 5: "⑤", 6: "⑥", 7: "⑦", 8: "⑧", 9: "⑨" });
const FT_STYLES = [
  ["Gras", "Bold", ftBlock(0x1D5D4, 0x1D5EE, 0x1D7EC)],
  ["Gras (serif)", "Bold (serif)", ftBlock(0x1D400, 0x1D41A, 0x1D7CE)],
  ["Italique", "Italic", ftBlock(0x1D434, 0x1D44E, 0, { h: "ℎ" })],
  ["Gras italique", "Bold italic", ftBlock(0x1D468, 0x1D482, 0)],
  ["Sans-serif", "Sans-serif", ftBlock(0x1D5A0, 0x1D5BA, 0x1D7E2)],
  ["Sans-serif italique", "Sans-serif italic", ftBlock(0x1D608, 0x1D622, 0)],
  ["Sans-serif gras italique", "Sans-serif bold italic", ftBlock(0x1D63C, 0x1D656, 0)],
  ["Script", "Script", ftBlock(0x1D49C, 0x1D4B6, 0, { B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ", e: "ℯ", g: "ℊ", o: "ℴ" })],
  ["Script gras", "Bold script", ftBlock(0x1D4D0, 0x1D4EA, 0)],
  ["Fraktur", "Fraktur", ftBlock(0x1D504, 0x1D51E, 0, { C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ" })],
  ["Fraktur gras", "Bold fraktur", ftBlock(0x1D56C, 0x1D586, 0)],
  ["Double trait", "Double-struck", ftBlock(0x1D538, 0x1D552, 0x1D7D8, { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ" })],
  ["Machine à écrire", "Monospace", ftBlock(0x1D670, 0x1D68A, 0x1D7F6)],
  ["Cerclé", "Circled", FT_CIRC],
  ["Carré noir", "Negative squared", Object.assign(ftBlock(0x1F170, 0, 0), Object.fromEntries([...Array(26)].map((_, i) => [String.fromCharCode(97 + i), String.fromCodePoint(0x1F170 + i)])))],
  ["Carré", "Squared", Object.assign(ftBlock(0x1F130, 0, 0), Object.fromEntries([...Array(26)].map((_, i) => [String.fromCharCode(97 + i), String.fromCodePoint(0x1F130 + i)])))],
  ["Pleine largeur", "Fullwidth", ftBlock(0xFF21, 0xFF41, 0xFF10)],
  ["Petites capitales", "Small caps", FT_SMALLCAPS],
  ["À l'envers", "Upside down", FT_FLIP, "rev"],
  ["Barré", "Strikethrough", null, "\u0336"],
  ["Souligné", "Underlined", null, "\u0332"]
];
function ftConv(txt, st) {
  const [, , map, extra] = st;
  if (!map) return [...txt].map(c => c === "\n" ? c : c + extra).join("");
  const out = [...txt].map(c => map[c] || map[c.toLowerCase()] || c);
  return extra === "rev" ? out.reverse().join("") : out.join("");
}
function ftMd(src) {
  const blocks = [];
  let x = esc(src).replace(/```([\s\S]*?)```/g, (_, c) => { blocks.push(`<div class="cbk">${c.replace(/^\n/, "")}</div>`); return `\u0000${blocks.length - 1}\u0000`; });
  x = x.replace(/`([^`\n]+)`/g, (_, c) => { blocks.push(`<code>${c}</code>`); return `\u0000${blocks.length - 1}\u0000`; });
  x = x.replace(/\|\|([\s\S]+?)\|\|/g, '<span class="spo">$1</span>')
    .replace(/\*\*\*(.+?)\*\*\*/g, "<b><i>$1</i></b>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/__(.+?)__/g, "<u>$1</u>")
    .replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/(^|\s)_([^_\n]+)_(?=\s|$|[.,!?])/g, "$1<i>$2</i>").replace(/~~(.+?)~~/g, "<s>$1</s>");
  x = x.split("\n").map(l => {
    const h = l.match(/^(#{1,3}) (.+)$/), q = l.match(/^-# (.+)$/), b = l.match(/^&gt; (.*)$/), li = l.match(/^[-*] (.+)$/);
    return h ? `<div class="h${h[1].length}">${h[2]}</div>` : q ? `<div class="sm2">${q[1]}</div>` : b ? `<div class="qt">${b[1]}</div>` : li ? `<div>• ${li[1]}</div>` : `<div>${l || "&nbsp;"}</div>`;
  }).join("");
  return x.replace(/\u0000(\d+)\u0000/g, (_, i) => blocks[+i]);
}
function ftWrap(pre, suf) {
  const t = $("ft-in"), a = t.selectionStart, b = t.selectionEnd, v = t.value;
  t.value = v.slice(0, a) + pre + v.slice(a, b) + suf + v.slice(b);
  t.focus(); t.setSelectionRange(a + pre.length, b + pre.length); ftUpd();
}
function ftLine(pre) {
  const t = $("ft-in"), v = t.value, a = t.selectionStart, b = t.selectionEnd;
  const s0 = a === 0 ? 0 : v.lastIndexOf("\n", a - 1) + 1;
  let e0 = v.indexOf("\n", b); if (e0 < 0) e0 = v.length;
  const seg = v.slice(s0, e0).split("\n").map(l => pre + l).join("\n");
  t.value = v.slice(0, s0) + seg + v.slice(e0);
  t.focus(); t.setSelectionRange(s0, s0 + seg.length); ftUpd();
}
function ftUpd() {
  const txt = $("ft-in").value;
  $("ft-pv").innerHTML = ftMd(txt);
  const box = $("ft-list");
  box.innerHTML = "";
  FT_STYLES.forEach(st => {
    const row = document.createElement("div"), nm = document.createElement("div"), pv = document.createElement("div"), b = document.createElement("button");
    const out = ftConv(txt, st);
    row.className = "tsr"; nm.className = "nm"; pv.className = "pvv";
    nm.textContent = st[0]; pv.textContent = out;
    b.type = "button"; b.className = "fant"; b.textContent = t("copyOut");
    b.onclick = async () => { try { await navigator.clipboard.writeText(out); b.textContent = t("copied"); } catch (er) { b.textContent = t("copyFail"); } setTimeout(() => b.textContent = t("copyOut"), 1500); };
    row.append(nm, pv, b); box.append(row);
  });
}
function ftInit() {
  const bar = $("ft-bar");
  [["fb_b", () => ftWrap("**", "**")], ["fb_i", () => ftWrap("*", "*")], ["fb_u", () => ftWrap("__", "__")], ["fb_s", () => ftWrap("~~", "~~")], ["fb_sp", () => ftWrap("||", "||")],
   ["fb_c", () => ftWrap("`", "`")], ["fb_cb", () => ftWrap("```\n", "\n```")], ["fb_q", () => ftLine("> ")], ["fb_h", () => ftLine("# ")], ["fb_sm", () => ftLine("-# ")], ["fb_l", () => ftLine("- ")]].forEach(([k, fn]) => {
    const b = mkBtn("", "fant sm", fn, k);
    b.onmousedown = e => e.preventDefault();
    bar.append(b);
  });
  $("ft-in").oninput = ftUpd;
  $("ft-pv").addEventListener("click", e => { const sp = e.target.closest(".spo"); if (sp) sp.classList.toggle("on"); });
  $("ft-copy").onclick = async () => {
    const b = $("ft-copy");
    try { await navigator.clipboard.writeText($("ft-in").value); b.textContent = t("copied"); } catch (e) { b.textContent = t("copyFail"); }
    setTimeout(() => b.textContent = t("fmtCopy"), 1500);
  };
}
ftInit();


/* ---------- Lien d'invitation de bot ---------- */
const INV_GROUPS = [
  ["invGeneral", [["View Channels", 10], ["Manage Channels", 4], ["Manage Roles", 28], ["Manage Server", 5], ["View Audit Log", 7], ["View Server Insights", 19], ["Manage Webhooks", 29], ["Manage Expressions", 30], ["Create Expressions", 43]]],
  ["invMembers", [["Create Invite", 0], ["Change Nickname", 26], ["Manage Nicknames", 27], ["Kick Members", 1], ["Ban Members", 2], ["Timeout Members", 40]]],
  ["invText", [["Send Messages", 11], ["Send Messages in Threads", 38], ["Create Public Threads", 35], ["Create Private Threads", 36], ["Embed Links", 14], ["Attach Files", 15], ["Add Reactions", 6], ["Use External Emojis", 18], ["Use External Stickers", 37], ["Mention Everyone", 17], ["Manage Messages", 13], ["Manage Threads", 34], ["Read Message History", 16], ["Send TTS Messages", 12], ["Send Voice Messages", 46], ["Create Polls", 49], ["Pin Messages", 51], ["Bypass Slowmode", 52], ["Use Application Commands", 31], ["Use External Apps", 50]]],
  ["invVoice", [["Connect", 20], ["Speak", 21], ["Video / Stream", 9], ["Use Soundboard", 42], ["Use External Sounds", 45], ["Use Voice Activity", 25], ["Priority Speaker", 8], ["Mute Members", 22], ["Deafen Members", 23], ["Move Members", 24], ["Set Voice Channel Status", 48], ["Request to Speak", 32]]],
  ["invEvents", [["Create Events", 44], ["Manage Events", 33]]],
  ["invAdv", [["Administrator", 3], ["Use Embedded Activities", 39], ["View Creator Monetization Analytics", 41]]]
];
const INV_BASIC = [10, 11, 14, 15, 16, 6, 18, 31];
const INV_PRE = [["invPNone", []], ["invPBasic", INV_BASIC], ["invPMod", [...INV_BASIC, 13, 1, 2, 40, 7, 34]], ["invPAdmin", [3]]];
const invMask = list => list.reduce((a, b) => a | (1n << BigInt(b)), 0n);
function invBits() { let v = 0n; document.querySelectorAll("#o-inv-perms input").forEach(c => { if (c.checked) v |= 1n << BigInt(c.dataset.bit); }); return v; }
function invSet(v) { document.querySelectorAll("#o-inv-perms input").forEach(c => { c.checked = ((v >> BigInt(c.dataset.bit)) & 1n) === 1n; }); }
function invUpd(fromNum) {
  const id = $("inv-id").value.trim(), gid = $("inv-gid").value.trim(), bits = invBits();
  if (!fromNum) $("inv-num").value = bits.toString();
  const sc = [$("inv-s1").checked && "bot", $("inv-s2").checked && "applications.commands"].filter(Boolean);
  const okId = /^\d{17,20}$/.test(id), msgs = [];
  let url = `https://discord.com/oauth2/authorize?client_id=${okId ? id : "CLIENT_ID"}&permissions=${bits}&scope=${sc.join("%20")}`;
  if (/^\d{17,20}$/.test(gid)) url += `&guild_id=${gid}&disable_guild_select=true`;
  $("inv-url").textContent = url;
  if (!okId) msgs.push(t("invNeedId"));
  if (!sc.length) msgs.push(t("invNoScope"));
  if (bits & 8n) msgs.push(t("invAdminWarn"));
  $("inv-msg").textContent = msgs.join(" ");
  const ok = okId && sc.length > 0;
  $("inv-copy").disabled = !ok;
  $("inv-open").classList.toggle("off", !ok);
  $("inv-open").setAttribute("href", ok ? url : "#");
}
function invInit() {
  const box = $("inv-perms");
  INV_GROUPS.forEach(([k, list]) => {
    const g = document.createElement("div"), h = document.createElement("h3"), grid = document.createElement("div");
    g.className = "pgrp"; grid.className = "pgrid"; h.dataset.i = k;
    list.forEach(([name, bit]) => {
      const l = document.createElement("label"), c = document.createElement("input"), sp = document.createElement("span");
      l.className = "chk"; c.type = "checkbox"; c.dataset.bit = bit; sp.textContent = name;
      c.onchange = () => invUpd(); l.append(c, sp); grid.append(l);
    });
    g.append(h, grid); box.append(g);
  });
  INV_PRE.forEach(([k, list]) => $("inv-presets").append(mkBtn("", "fant sm", () => { invSet(invMask(list)); invUpd(); }, k)));
  ["inv-id", "inv-gid", "inv-s1", "inv-s2"].forEach(id => { $(id).oninput = $(id).onchange = () => invUpd(); });
  $("inv-num").oninput = () => {
    try { const v = BigInt($("inv-num").value.trim() || "0"); if (v >= 0n && v < (1n << 64n)) { invSet(v); invUpd(true); } } catch (e) {}
  };
  $("inv-copy").onclick = async () => {
    const b = $("inv-copy");
    try { await navigator.clipboard.writeText($("inv-url").textContent); b.textContent = t("copied"); } catch (e) { b.textContent = t("copyFail"); }
    setTimeout(() => b.textContent = t("copyOut"), 1500);
  };
  invSet(invMask(INV_BASIC));
  tr(box); tr($("inv-presets"));
}
invInit();


buildEmbedForm(); $("toolPanel").parentNode.append($("insPanel"), $("toolPanel")); formV2(); tplList(); coRender(); tr(); buildIns(); invUpd(); tsUpd(); ftUpd();
IC("bw").value = 6; IC("bc").value = "#b48cff"; IC("grad").checked = true; icUpd(); setBuilder("v2");
let phPret = false;
const SECTIONS = { icone: "icons", message: "embed", couleur: "colored", polices: "textfmt", dates: "timestamps", invitation: "invite", images: "download" };
export function ouvrir(nom) {
  for (const [k, id] of Object.entries(SECTIONS)) $("pg-" + id).classList.toggle("hidden", k !== nom);
  if (nom === "icone" && !phPret) { phPret = true; phGrid(); if (!icImg && !IC("sym").value) phPick("crown-simple"); }
  if (nom === "message") { buildIns(); loadShared(); }
}

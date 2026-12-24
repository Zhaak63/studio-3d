// L'interface : reglages, import, lecture et exports.
import { chargerImage, preparer } from './contour.js?v=1798109943';
import { Scene, MATIERES, ANIMATIONS, LUMIERES, flouter } from './scene.js?v=1798109943';
import * as X from './export.js?v=1798109943';
import * as B from './banniere.js?v=1798109943';
import { PLANS, LUEURS, VFX, DEPART_CINEMA } from './cinema.js?v=1798109943';

const $ = (s) => document.querySelector(s);
const DEFAUT = { matiere: 'chrome', couleur: '#e9e9f2', coteLibre: false, coteCouleur: '#2a0f63', epaisseur: 28, biseau: 30, relief: 35, lumiere: 'zhaak', eclairage: 100, halo: 35, haloCouleur: '#8a3dff', ombre: 30,
  animation: 'balance', duree: 4, intensite: 100, sens: 1, angleX: 0, angleY: 0, taille: 100, posX: 0, posY: 0,
  fond: 'zhaak', fondA: '#5b1fd6', fondB: '#08050f', fondAngle: 135, fondFlou: 0, fondSombre: 0, fondZoom: 100, format: '1:1', qualite: 1080, fps: 30, sortie: 'mp4', usage: 'message', retirer: false, tolerance: 40, t3d: '', t3dpolice: 'gras' };
// Deux onglets, un seul logo : seuls le logo et sa lecture sont communs, chaque onglet a son style.
const COMMUNS = ['t3d', 't3dpolice', 'retirer', 'tolerance'];
const DEPART = { logo: DEFAUT, banniere: { ...DEFAUT, ...B.DEFAUT_B } };
const CLE = 'studio3d-zhaak'; let mode = 'logo'; const etats = { logo: { ...DEPART.logo }, banniere: { ...DEPART.banniere } };
try { const s = JSON.parse(localStorage.getItem(CLE)); for (const m in etats) { const v = s?.etats?.[m] ?? (m === 'logo' ? s : null); for (const k in DEPART[m]) if (typeof v?.[k] === typeof DEPART[m][k]) etats[m][k] = v[k]; } } catch { /* premier passage */ }
{ const e = etats.banniere, m = e.modele; if (!B.MODELES[m]) Object.assign(e, B.placer(B.STYLE, e.format), { modele: B.STYLE }, m === 'cinema' ? {} : { t1: '', t2: '' }); } // anciens styles remplaces
for (const e of Object.values(etats)) if (e.fond === 'image') e.fond = 'zhaak'; // l'image importee n'est pas gardee
let r = etats.logo; const ban = () => mode === 'banniere';
for (const m in etats) if (!MATIERES[etats[m].matiere]) etats[m].matiere = DEPART[m].matiere; if (!ANIMATIONS[r.animation]) r.animation = DEFAUT.animation; if (!LUMIERES[r.lumiere]) r.lumiere = DEFAUT.lumiere;
if (!X.GIFS[r.usage]) r.usage = DEFAUT.usage;
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify({ etats })); } catch { /* prive */ } };

const FORMATS = { '1:1': [1, 1, 'Carré'], '16:9': [16, 9, 'Paysage'], '9:16': [9, 16, 'Story'], '4:5': [4, 5, 'Post'], '3:1': [3, 1, 'Bannière'], '5:2': [5, 2, 'Large'] };
const rapport = () => { if (ban()) { const f = B.FORMATS_B[r.format] ?? B.FORMATS_B.profil; return [f.w, f.h]; } return FORMATS[r.format] ?? FORMATS['1:1']; };
const FONDS = { motif: 'Motif du logo', zhaak: 'Zhaak', image: 'Mon image', aurore: 'Aurore', degrade: 'Dégradé', uni: 'Uni', aucun: 'Transparent' };
const SORTIES = { mp4: ['MP4', 'Pour les réseaux et Discord. Pas de transparence.'], webm: ['WebM', 'Garde la transparence, idéal pour OBS et le web.'], gif: ['GIF', 'Réglé tout seul pour passer sur Discord.'], png: ['Image PNG', 'L’instant affiché, en haute définition.'], zip: ['Suite PNG', 'Une image par instant, pour le montage.'] };
/** Dimensions : la qualite fixe le petit cote, sans depasser 2560 px. */
function dims(q = r.qualite) { if (ban()) return rapport(); const [a, b] = FORMATS[r.format] ?? FORMATS['1:1']; let k = q / Math.min(a, b); k = Math.min(k, 2560 / Math.max(a, b)); return [Math.round(a * k / 2) * 2, Math.round(b * k / 2) * 2]; }

// ---------------------------------------------------------------- panneaux
let logoNom = 'Logo Zhaak (exemple)', logoImage = null, fondImage = null, fondNom = '', fondZhaak = null, exportEnCours = null, resultat = null;
const curseur = (k, nom, min, max, unite = '', pas = 1) => `<label class="reg" for="${k}"><span>${nom}</span><output id="${k}-v"></output><input type="range" id="${k}" data-k="${k}" data-u="${unite}" min="${min}" max="${max}" step="${pas}"></label>`;
const couleur = (k, nom) => `<label class="ligne" for="${k}"><span>${nom}</span><input type="color" id="${k}" data-k="${k}"></label>`;
const bascule = (k, nom) => `<label class="ligne" for="${k}"><span>${nom}</span><input type="checkbox" id="${k}" data-k="${k}"></label>`;
const choix = (k, liste, trois) => `<div class="choix ${trois ? 'trois' : ''}" role="group">${liste.map(([v, n, avant = '']) => `<button type="button" data-c="${k}" data-v="${v}">${avant}<span>${n}</span></button>`).join('')}</div>`;
const bille = (id, m) => (id === 'origine' ? '<span class="bille" style="background:conic-gradient(#ff5b5b,#ffc25a,#4fd58a,#4a9dff,#a259ff,#ff5b5b)"></span>' : `<span class="bille" style="background:${m.metalness ? `radial-gradient(circle at 34% 26%,#fff 0 9%,transparent 26%),linear-gradient(160deg,color-mix(in srgb,${m.couleur} 72%,#fff),${m.couleur} 42%,color-mix(in srgb,${m.couleur} 28%,#000) 56%,${m.couleur})` : `radial-gradient(circle at 34% 28%,color-mix(in srgb,${m.couleur} 60%,#fff),${m.couleur} 60%)`}"></span>`);

const mots = (k, nom, ex) => `<label class="champ" for="${k}"><span>${nom}</span><input type="text" id="${k}" data-k="${k}" maxlength="${k === 'repTextes' ? 160 : 60}" placeholder="${ex}" autocomplete="off"></label>`;
const texte = (k, titre, ex) => `<div class="bloc"><h2 style="margin:0">${titre}</h2>${mots(k, 'Texte', ex)}${choix(k + 'police', Object.entries(B.POLICES).map(([v, p]) => [v, `<span style="font:${p.css[0]} 16px ${p.f}">${p.nom}</span>`]))}
    ${curseur(k + 'taille', 'Taille', 4, 70, ' %', 0.5)}${couleur(k + 'couleur', 'Couleur')}<div>${choix(k + 'effet', Object.entries(B.EFFETS))}</div>${curseur(k + 'x', 'Position horizontale', 0, 100, ' %')}${curseur(k + 'y', 'Position verticale', 0, 100, ' %')}</div>`;
const PANNEAUX = {
  Format: () => `<div><h2>Ambiance</h2>${choix('modele', Object.entries(B.MODELES).map(([k, m]) => [k, m.nom]))}<p class="aide">Un clic remet le rendu exact de l’ambiance. Tes textes sont gardés.</p></div>
    <div><h2>Pour quel endroit ?</h2>${choix('format', Object.entries(B.FORMATS_B).map(([k, f]) => [k, `${f.nom}<br>${f.w} × ${f.h}`]))}</div><p class="aide" id="b-aide"></p>
    ${bascule('zones', 'Aperçu dans Discord')}<div id="b-nom">${mots('nomApercu', 'Nom affiché dans l’aperçu', 'Ton pseudo')}</div>
    ${bascule('logoVisible', 'Afficher le logo 3D')}<p class="aide">Glisse le logo ou un texte dans l’aperçu pour le déplacer. Le logo est le même que dans l’onglet Logo, mais chaque onglet a sa matière et sa lumière.</p>
    <button class="gros second" type="button" data-a="reset">Tout remettre à zéro</button>`,
  Logo: () => `<div class="logo"><canvas id="mini"></canvas><span id="logo-nom"></span></div>
    <button class="gros" type="button" data-a="logo">Importer mon logo</button><p class="aide">SVG ou PNG transparent de préférence. Ton logo reste sur ton appareil.</p>
    <div id="detourage">${bascule('retirer', 'Retirer le fond de l’image')}${curseur('tolerance', 'Tolérance', 5, 120)}</div>
    <div class="bloc">${mots('t3d', 'Ou écris un texte à mettre en 3D', 'Ton pseudo')}${choix('t3dpolice', Object.entries(B.POLICES).map(([v, p]) => [v, `<span style="font:${p.css[0]} 16px ${p.f}">${p.nom}</span>`]))}<button class="gros second" type="button" data-a="texte3d">Mettre ce texte en 3D</button></div>
    ${curseur('epaisseur', 'Épaisseur', 1, 100, ' %')}${curseur('biseau', 'Biseau', 0, 100, ' %')}${curseur('relief', 'Relief de la face', 0, 100, ' %')}
    ${curseur('taille', 'Taille', 30, 160, ' %')}${curseur('posX', 'Position horizontale', -100, 100, ' %')}${curseur('posY', 'Position verticale', -100, 100, ' %')}
    <button class="gros second" type="button" data-a="reset">Tout remettre à zéro</button>`,
  Matière: () => `<div><h2>Finition</h2>${choix('matiere', Object.entries(MATIERES).map(([k, m]) => [k, m.nom, bille(k, m)]))}</div>
    <div id="teinte">${couleur('couleur', 'Couleur')}</div>
    ${bascule('coteLibre', 'Couleur différente sur les côtés')}<div id="cote">${couleur('coteCouleur', 'Couleur des côtés')}</div>
    <div><h2>Lumière</h2>${choix('lumiere', Object.entries(LUMIERES).map(([k, l]) => [k, l.nom, `<span class="bille" style="background:conic-gradient(${l.panneaux[0]} 0 33%,${l.panneaux[1]} 0 66%,${l.panneaux[2]} 0)"></span>`]))}</div>
    ${curseur('eclairage', 'Intensité de la lumière', 20, 220, ' %')}<div class="b-seul pan" style="padding:0">${bascule('lumiereTourne', 'Lumière qui tourne autour du logo')}${curseur('arete', 'Arêtes lumineuses', 0, 100, ' %')}<div><h2>Style de lueur</h2>${choix('lueur', Object.entries(LUEURS).map(([k, l]) => [k, l.nom]))}</div>
    <div><h2>Effet animé</h2>${choix('vfx', Object.entries(VFX))}</div><div id="b-vfx">${curseur('vfxForce', 'Force de l’effet', 10, 100, ' %')}${couleur('vfxCouleur', 'Couleur de l’effet')}</div></div>
    ${curseur('halo', 'Halo', 0, 100, ' %')}<div id="halo-c">${couleur('haloCouleur', 'Couleur du halo et des arêtes')}</div>${curseur('ombre', 'Ombre', 0, 100, ' %')}`,
  Textes: () => `${texte('t1', 'Titre', 'Ton pseudo')}${texte('t2', 'Sous-titre', 'Ce que tu fais')}
    <div><h2>Alignement</h2>${choix('aligne', [['left', 'Gauche'], ['center', 'Centre'], ['right', 'Droite']], true)}</div><div><h2>Animation des textes</h2>${choix('texteAnim', Object.entries(B.ANIM_TEXTE))}</div>
    <p class="aide">Avec la police Zhaak, mets une barre | pour choisir où le gras s’arrête : Infor|mation.</p>`,
  Animation: () => `<div class="b-seul"><h2>Mouvement de caméra</h2>${choix('camera', Object.entries(B.CAMERAS).map(([k, c]) => [k, c.nom]))}</div><div id="b-plans"><h2>Les plans de la séquence</h2><div class="choix">${PLANS.map(([n, q], i) => `<button type="button" data-plan="${q}"><b>${i + 1}</b><span>${n}</span></button>`).join('')}</div></div><div id="b-cam">${curseur('camForce', 'Force du mouvement', 10, 100, ' %')}</div><h2 class="b-seul" style="margin:0">Mouvement du logo</h2>${choix('animation', Object.entries(ANIMATIONS).map(([k, a]) => [k, a.nom]))}
    ${curseur('duree', 'Durée', 1, 12, ' s', 0.5)}${curseur('intensite', 'Amplitude', 20, 200, ' %')}
    <div><h2>Sens</h2>${choix('sens', [['1', 'Normal'], ['-1', 'Inversé']])}</div>
    ${curseur('angleX', 'Inclinaison de départ', -90, 90, '°')}${curseur('angleY', 'Rotation de départ', -180, 180, '°')}<p class="aide">Tu peux aussi tourner le logo directement dans l’aperçu.</p>`,
  Fond: () => `${choix('fond', Object.entries(FONDS).map(([k, n]) => [k, n]))}
    <div id="f-image"><button class="gros" type="button" data-a="fond">Importer mon fond</button><p class="aide" id="fond-nom"></p></div>
    <div id="f-a">${couleur('fondA', 'Couleur')}</div><div id="f-b">${couleur('fondB', 'Deuxième couleur')}${curseur('fondAngle', 'Angle', 0, 360, '°')}</div>
    <div id="f-r">${curseur('fondZoom', 'Zoom', 100, 300, ' %')}${curseur('fondFlou', 'Flou', 0, 100, ' %')}${curseur('fondSombre', 'Assombrir', 0, 90, ' %')}</div>
    <div class="b-seul pan" style="padding:0"><h2 style="margin:0">Décor</h2>${bascule('reperes', 'Repères en pointillés')}<div id="b-rep">${mots('repTextes', 'Textes des repères, séparés par |', 'haut gauche | haut | haut droite | …')}</div>
    ${curseur('particules', 'Particules', 0, 100, ' %')}${curseur('rayons', 'Rayons de lumière', 0, 100, ' %')}${curseur('grille', 'Grille', 0, 100, ' %')}${curseur('grain', 'Grain', 0, 100, ' %')}${curseur('vignette', 'Bords sombres', 0, 100, ' %')}${couleur('decoCouleur', 'Couleur du décor')}</div>
    <div class="l-seul"><h2>Format</h2>${choix('format', Object.entries(FORMATS).map(([k, f]) => [k, `${f[2]}<br>${k}`]), true)}</div>`,
  Export: () => `<div><h2>Fichier</h2>${choix('sortie', Object.entries(SORTIES).map(([k, s]) => [k, s[0]]))}</div><p class="aide" id="s-aide"></p>
    <div id="s-gif"><h2>Pour Discord</h2>${choix('usage', Object.entries(X.GIFS).filter(([, g]) => !g.cache).map(([k, g]) => [k, g.nom]))}</div>
    <div id="s-q"><h2>Qualité</h2>${choix('qualite', [['512', '512 px'], ['720', '720 px'], ['1080', '1080 px']], true)}</div>
    <div id="s-fps"><h2>Images par seconde</h2>${choix('fps', [['30', '30'], ['60', '60']])}</div>
    <p class="aide" id="s-dims"></p><button class="gros" type="button" data-a="export" id="exporter">Télécharger</button>
    <div id="avance" hidden><div class="barre"><i></i></div><div class="ligne"><span id="pourcent"></span><button class="gros second" style="width:auto" type="button" data-a="stop">Annuler</button></div></div>
    <div class="resultat" id="resultat"></div>`,
};
$('aside nav').innerHTML = Object.keys(PANNEAUX).map((n, i) => `<button type="button" role="tab" id="o-${i}" aria-controls="p-${i}">${n}</button>`).join('');
$('#panneaux').innerHTML = Object.values(PANNEAUX).map((f, i) => `<div class="pan" role="tabpanel" id="p-${i}" aria-labelledby="o-${i}">${f()}</div>`).join('');
const onglets = [...document.querySelectorAll('aside nav button')]; const NOMS = Object.keys(PANNEAUX); let actif = 0; const ouvert = { logo: NOMS.indexOf('Logo'), banniere: 0 };
function onglet(i) { actif = i; ouvert[mode] = i; onglets[i].scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); onglets.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; $(`#p-${j}`).hidden = i !== j; }); $('#panneaux').scrollTop = 0; }
onglets.forEach((b, i) => { b.onclick = () => onglet(i); b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { let n = i; do n = (n + d + onglets.length) % onglets.length; while (onglets[n].hidden); onglet(n); onglets[n].focus(); } }; }); onglet(ouvert.logo);

function afficher() {
  for (const e of document.querySelectorAll('[data-k]')) {
    const v = r[e.dataset.k]; if (e.type === 'checkbox') e.checked = v; else if (e.value !== String(v)) e.value = v;
    if (e.type === 'range') { e.style.setProperty('--p', `${(v - e.min) / (e.max - e.min) * 100}%`); $(`#${e.id}-v`).textContent = String(v).replace('.', ',') + e.dataset.u; }
  }
  for (const b of document.querySelectorAll('[data-c]')) b.setAttribute('aria-pressed', String(r[b.dataset.c]) === b.dataset.v);
  const voir = (s, c) => { $(s).hidden = !c; };
  voir('#teinte', r.matiere !== 'origine'); voir('#cote', r.coteLibre); voir('#halo-c', r.halo > 0);
  voir('#f-image', r.fond === 'image'); voir('#f-a', ['uni', 'degrade', 'aurore', 'motif'].includes(r.fond)); voir('#f-b', ['degrade', 'aurore', 'motif'].includes(r.fond)); $('label[for=fondAngle]').hidden = r.fond !== 'degrade';
  for (const e of document.querySelectorAll('.b-seul')) e.hidden = !ban(); for (const e of document.querySelectorAll('.l-seul')) e.hidden = ban(); voir('#b-cam', ban() && !['aucune', 'cinema'].includes(r.camera)); voir('#b-plans', ban() && r.camera === 'cinema'); voir('#b-vfx', r.vfx !== 'aucun'); voir('#b-nom', r.zones && ['profil', 'serveur'].includes(r.format)); voir('#b-rep', ban() && r.reperes);
  for (const b of document.querySelectorAll('[data-c=sortie]')) b.hidden = ban() && b.dataset.v === 'zip'; for (const b of document.querySelectorAll('[data-c=fond]')) b.hidden = ban() && b.dataset.v === 'aucun';
  if (ban()) $('#b-aide').textContent = (B.FORMATS_B[r.format] ?? B.FORMATS_B.profil).aide; zones(); voir('#f-r', r.fond === 'image' || r.fond === 'zhaak');
  voir('#s-fps', !['png', 'gif'].includes(r.sortie)); voir('#s-q', !ban() && r.sortie !== 'png' && r.sortie !== 'gif'); voir('#s-gif', !ban() && r.sortie === 'gif'); $('label[for=tolerance]').hidden = !r.retirer;
  $('#logo-nom').textContent = logoNom; $('#fond-nom').textContent = fondNom ? `Fond actuel : ${fondNom}` : 'JPG, PNG ou WebP. Il reste sur ton appareil.';
  const [w, h] = tailleSortie(); const opaque = r.fond !== 'aucun';
  $('#s-aide').textContent = (r.sortie === 'gif' ? X.GIFS[ban() ? 'banniere' : r.usage].aide : SORTIES[r.sortie][1]) + (r.sortie === 'mp4' && !opaque ? ' Le fond transparent deviendra noir : choisis WebM pour le garder.' : '');
  $('#s-dims').textContent = `${r.sortie === 'gif' && !ban() && !X.GIFS[r.usage].fixe ? 'Jusqu’à ' : ''}${w} × ${h} px${r.sortie === 'png' ? '' : `, ${String(r.duree).replace('.', ',')} s${ANIMATIONS[r.animation].unique ? '' : ' en boucle'}`}. ${opaque || r.sortie === 'mp4' ? 'Avec fond' : 'Fond transparent'}.`;
}
function tailleSortie() { if (ban()) { const f = B.FORMATS_B[r.format] ?? B.FORMATS_B.profil; return r.sortie === 'gif' ? [f.gif, Math.round(f.gif * f.h / f.w)] : [f.w, f.h]; } if (r.sortie === 'png') return dims(2048); const d = dims(); if (r.sortie !== 'gif') return d; const g = X.GIFS[r.usage]; if (g.carre) return [g.cote, g.cote]; const k = Math.min(1, g.cote / Math.max(...d)); return d.map((x) => Math.round(x * k)); }
const PLACES = ['posX', 'posY', 'taille', 't1x', 't1y', 't1taille', 't2x', 't2y', 't2taille'];
function changer(k, v) {
  r[k] = v; if (COMMUNS.includes(k)) for (const e of Object.values(etats)) e[k] = v;
  if (k === 'modele') { Object.assign(r, B.placer(v, r.format), { angleX: 0, angleY: 0 }); t0 = performance.now(); pause(false); }
  if (k === 'matiere' && MATIERES[v].couleur) r.couleur = MATIERES[v].couleur;
  if (k === 'format' && ban()) { const n = B.placer(r.modele, v); for (const x of PLACES) if (x in n) r[x] = n[x]; }
  if (k === 'fond' && v === 'image' && !fondImage) $('#fichierFond').click();
  if (k === 'retirer' || k === 'tolerance') { clearTimeout(changer.t); changer.t = setTimeout(refaireLogo, 150); }
  if (k === 'format' || k === 'zones') cadrer(); if (k === 'animation') { t0 = performance.now(); pause(false); }
  afficher(); garder(); sale = true;
}
$('#panneaux').addEventListener('input', (e) => { const k = e.target.dataset.k; if (k) changer(k, e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? Number(e.target.value) : e.target.value); });
$('#panneaux').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.plan) { t = Number(b.dataset.plan); pause(true); return; }
  if (b.dataset.c) changer(b.dataset.c, typeof DEPART[mode][b.dataset.c] === 'number' ? Number(b.dataset.v) : b.dataset.v);
  ({ texte3d: texteEn3D, logo: () => $('#fichierLogo').click(), fond: () => $('#fichierFond').click(), export: exporter, stop: () => { if (exportEnCours) exportEnCours.stop = true; }, reset: () => { const { retirer, tolerance } = r; for (const k of ban() ? Object.keys(DEFAUT_SEUL()) : COMMUNS.filter((x) => x !== 'retirer' && x !== 'tolerance')) for (const e of ban() ? [r] : Object.values(etats)) e[k] = DEPART[mode][k]; if (!ban()) Object.assign(r, DEFAUT, { retirer, tolerance }); cadrer(); afficher(); garder(); sale = true; dire('Réglages remis à zéro.'); } })[b.dataset.a]?.();
});
const DEFAUT_SEUL = () => Object.fromEntries(Object.entries(DEPART.banniere).filter(([k]) => !COMMUNS.includes(k)));
function dire(m) { $('#message').textContent = m; clearTimeout(dire.t); dire.t = setTimeout(() => { $('#message').textContent = ''; }, 5000); }

// ------------------------------------------------------------------ images
async function importerLogo(f) {
  try { const img = await chargerImage(f); const essai = preparer(img); logoImage = img; logoNom = f.name || 'Logo collé'; for (const e of Object.values(etats)) { e.retirer = essai.retire; if (e.matiere === DEFAUT.matiere && e.couleur === DEFAUT.couleur) e.matiere = 'origine'; } refaireLogo(); dire(essai.retire ? 'Logo importé. J’ai retiré son fond uni.' : 'Logo importé.'); } catch (e) { dire(e.message); }
}
function refaireLogo() {
  try { const p = preparer(logoImage, { retirerFond: r.retirer, tolerance: r.tolerance }); scene.poserLogo(p.canvas); const m = $('#mini'); m.width = p.canvas.width / 5; m.height = p.canvas.height / 5; m.getContext('2d').drawImage(p.canvas, 0, 0, m.width, m.height); sale = true; } catch (e) { dire(e.message); }
  afficher(); garder();
}
/** Un texte devient un logo : on le dessine a plat, puis il suit le meme chemin qu'une image. */
function texteEn3D() {
  const m = r.t3d.trim(); if (!m) { dire('Écris d’abord un texte.'); $('#t3d').focus(); return; }
  const c = B.dessinerMot(m, r.t3dpolice); logoImage = c; logoNom = `Texte « ${m} »`; for (const e of Object.values(etats)) { e.retirer = false; if (e.matiere === 'origine') { e.matiere = 'chrome'; e.couleur = MATIERES.chrome.couleur; } } refaireLogo(); dire('Texte mis en 3D.');
}
async function importerFond(f) { try { fondImage = await chargerImage(f); fondNom = f.name || 'image collée'; r.fond = 'image'; fondCache = null; dire('Fond importé.'); } catch (e) { dire(e.message); } afficher(); garder(); sale = true; }
$('#fichierLogo').onchange = (e) => { if (e.target.files[0]) importerLogo(e.target.files[0]); e.target.value = ''; };
$('#fichierFond').onchange = (e) => { if (e.target.files[0]) importerFond(e.target.files[0]); e.target.value = ''; };
$('#fichierFond').addEventListener('cancel', () => { if (r.fond === 'image' && !fondImage) changer('fond', 'zhaak'); });
// Glisser-deposer : sur l'onglet Fond, l'image devient le fond.
const versFond = () => NOMS[actif] === 'Fond';
let prof = 0; const survol = (o) => { $('#depot').textContent = versFond() ? 'Dépose ton fond ici' : 'Dépose ton logo ici'; document.body.classList.toggle('survol', o); };
addEventListener('dragenter', (e) => { e.preventDefault(); prof++; survol(true); }); addEventListener('dragleave', () => { if (--prof <= 0) { prof = 0; survol(false); } }); addEventListener('dragover', (e) => e.preventDefault());
addEventListener('drop', (e) => { e.preventDefault(); prof = 0; survol(false); const f = e.dataTransfer.files[0]; if (f) (versFond() ? importerFond : importerLogo)(f); });
addEventListener('paste', (e) => { const f = [...e.clipboardData.files][0]; if (f) (versFond() ? importerFond : importerLogo)(f); });

let fondCache = null;
function peindreFond(ctx, w, h, t = 0) {
  if (r.fond === 'motif') B.motif(ctx, w, h, t, r.fondA, r.fondB, scene.vignette, r.lueur ? LUEURS[r.lueur].f(t, r.duree) * 0.5 + 0.5 : 1); else if (r.fond === 'aurore') B.aurore(ctx, w, h, t, r.fondA, r.fondB); else peindreFixe(ctx, w, h);
  if (ban()) B.decorDerriere(ctx, w, h, t, r);
}
const peindreDevant = (ctx, w, h, t) => (ban() ? B.decorDevant(ctx, w, h, t, r) : null);
function peindreFixe(ctx, w, h) {
  if (r.fond === 'aucun') return;
  if (r.fond === 'uni') { ctx.fillStyle = r.fondA; ctx.fillRect(0, 0, w, h); return; }
  if (r.fond === 'degrade') { const a = (r.fondAngle - 90) * Math.PI / 180; const l = (Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a))) / 2; const g = ctx.createLinearGradient(w / 2 - Math.cos(a) * l, h / 2 - Math.sin(a) * l, w / 2 + Math.cos(a) * l, h / 2 + Math.sin(a) * l); g.addColorStop(0, r.fondA); g.addColorStop(1, r.fondB); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); return; }
  const img = r.fond === 'image' && fondImage ? fondImage : fondZhaak; if (!img) { ctx.fillStyle = '#110a1f'; ctx.fillRect(0, 0, w, h); return; }
  const cle = [img.src, w, h, r.fondZoom, r.fondFlou, r.fondSombre].join();
  if (fondCache?.cle !== cle) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    const m = r.fondFlou > 0 ? 1 + r.fondFlou / 700 : 1; const k = Math.max(w / img.naturalWidth, h / img.naturalHeight) * r.fondZoom / 100 * m; const lw = img.naturalWidth * k, lh = img.naturalHeight * k;
    x.drawImage(img, (w - lw) * (r.fond === 'zhaak' ? 0.3 : 0.5), (h - lh) / 2, lw, lh);
    if (r.fondFlou > 0) { const b = flouter(c, w, h, 0.004 + r.fondFlou / 100 * 0.07); x.imageSmoothingEnabled = true; x.drawImage(b, 0, 0, w, h); }
    if (r.fondSombre > 0) { x.fillStyle = `rgb(0 0 0 / ${r.fondSombre / 100})`; x.fillRect(0, 0, w, h); }
    fondCache = { cle, c };
  }
  ctx.drawImage(fondCache.c, 0, 0);
}

// ----------------------------------------------------------------- lecture
const vue = $('#vue'), ctx = vue.getContext('2d'); let scene, boites = null, sale = true, enPause = matchMedia('(prefers-reduced-motion:reduce)').matches, t = 0.12, t0 = performance.now() - t * r.duree * 1000;
function cadrer() {
  const c = $('#cadre'), W = c.clientWidth, H = c.clientHeight, [a, b] = rapport(), plus = ban() && r.zones ? { profil: 0.72, serveur: 0.62 }[r.format] ?? 0 : 0; const petit = W < 600; const mx = petit ? 18 : 64, my = petit ? 14 : 44;
  const k = Math.min((W - mx * 2) / a, (H - my * 2) / (b * (1 + plus))); const w = Math.max(40, a * k), h = Math.max(40, b * k); const p = Math.min(devicePixelRatio || 1, 2, (ban() ? 1500 : 1100) / Math.max(w, h) || 1);
  vue.style.width = `${w}px`; vue.style.height = `${h}px`; vue.style.marginBottom = `${h * plus}px`; vue.width = Math.round(w * Math.max(1, p)); vue.height = Math.round(h * Math.max(1, p));
  const s = c.style; s.setProperty('--g', `${(W - w) / 2}px`); s.setProperty('--r', `${(W + w) / 2}px`); s.setProperty('--t', `${(H - h * (1 + plus)) / 2}px`); s.setProperty('--b', `${(H - h * (1 + plus)) / 2 + h}px`); sale = true;
}
function pause(p) { if (enPause && !p) t0 = performance.now() - t * r.duree * 1000; enPause = p; $('#jouer').classList.toggle('pause', p); $('#jouer').setAttribute('aria-label', p ? 'Lire l’animation' : 'Mettre en pause'); sale = true; }
function tour() {
  requestAnimationFrame(tour); if (exportEnCours || document.hidden || document.body.classList.contains('outil')) return;
  if (!enPause) { t = (performance.now() - t0) / 1000 / r.duree; if (t >= (ANIMATIONS[r.animation].unique ? 1.4 : 1)) { t0 = performance.now(); t = 0; } sale = true; }
  if (!sale) return; sale = false; const u = Math.min(1, Math.max(0, t));
  boites = scene.dessiner(ctx, vue.width, vue.height, u, r, peindreFond, peindreDevant); $('#temps').value = u * 1000; $('#temps').style.setProperty('--p', `${u * 100}%`);
}
$('#jouer').onclick = () => pause(!enPause);
$('#temps').oninput = (e) => { t = e.target.value / 1000; pause(true); };
$('#recentrer').onclick = () => { if (ban()) { const n = B.placer(r.modele, r.format); for (const x of PLACES) r[x] = n[x] ?? B.DEFAUT_B[x]; r.angleX = r.angleY = 0; afficher(); garder(); sale = true; return; } r.angleX = r.angleY = r.posX = r.posY = 0; r.taille = 100; afficher(); garder(); sale = true; };
addEventListener('keydown', (e) => { if (e.code === 'Space' && !document.body.classList.contains('outil') && !/INPUT|BUTTON|A/.test(e.target.tagName)) { e.preventDefault(); pause(!enPause); } });
let prise = null;
vue.onpointerdown = (e) => { vue.setPointerCapture(e.pointerId); prise = [e.clientX, e.clientY, r.angleX, r.angleY];
  if (ban()) { const b = vue.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * vue.width, y = (e.clientY - b.top) / b.height * vue.height; const k = ['t1', 't2'].find((n) => { const z = boites?.[n]; return z && x >= z[0] - 8 && x <= z[0] + z[2] + 8 && y >= z[1] && y <= z[1] + z[3]; }); prise = { x: e.clientX, y: e.clientY, k, a: k ? r[k + 'x'] : r.posX, b: k ? r[k + 'y'] : r.posY }; } };
vue.onpointermove = (e) => { if (!prise) return;
  if (ban()) { const f = prise.k ? 100 : 200, dx = (e.clientX - prise.x) / vue.clientWidth * f, dy = (e.clientY - prise.y) / vue.clientHeight * f, tenir = (v, m) => Math.round(Math.max(m, Math.min(100, v))); if (prise.k) { r[prise.k + 'x'] = tenir(prise.a + dx, 0); r[prise.k + 'y'] = tenir(prise.b + dy / B.echelle(vue.width, vue.height), 0); } else { r.posX = tenir(prise.a + dx, -100); r.posY = tenir(prise.b + dy, -100); } afficher(); sale = true; return; }
  const tourne = (v) => ((v + 540) % 360) - 180; r.angleY = Math.round(tourne(prise[3] + (e.clientX - prise[0]) * 0.5)); r.angleX = Math.round(Math.max(-90, Math.min(90, prise[2] + (e.clientY - prise[1]) * 0.5))); afficher(); sale = true; };
vue.onpointerup = vue.onpointercancel = () => { prise = null; garder(); };
vue.addEventListener('wheel', (e) => { e.preventDefault(); changer('taille', Math.round(Math.max(30, Math.min(160, r.taille - Math.sign(e.deltaY) * 4)))); }, { passive: false });

// ------------------------------------------------------------------ export
async function telecharger(blob, nom) {
  // Dans claude.ai les telechargements passent par la page hote ; ailleurs, un lien suffit.
  const d = await self.claude?.use?.('downloads').catch(() => null);
  if (d) return d.save({ filename: nom, data: blob });
  const a = document.createElement('a'); a.href = resultat; a.download = nom; document.body.append(a); a.click(); a.remove();
}
async function exporter() {
  if (exportEnCours || !scene.formes) return; const e = exportEnCours = { stop: false }; const s = { ...r }; const [w, h] = tailleSortie();
  $('#exporter').disabled = true; $('#avance').hidden = false; $('#resultat').replaceChildren();
  const suivi = (x, cran = 0) => { $('#avance i').style.width = `${x * 100}%`; $('#pourcent').textContent = `${cran ? 'Trop lourd, j’allège' : 'Création'}… ${Math.round(x * 100)} %`; }; suivi(0);
  const transparent = s.fond === 'aucun' && s.sortie !== 'mp4';
  // Un GIF n'a pas de demi-transparence : ombre et halo y feraient une tache. Et un emoji doit remplir son cadre.
  if (s.sortie === 'gif' && transparent) s.halo = s.ombre = 0; if (ban()) s.usage = 'banniere'; if (s.sortie === 'gif' && X.GIFS[s.usage].grand) s.taille = Math.min(200, s.taille * 1.25); const noir = (c, a, b) => { c.fillStyle = '#000'; c.fillRect(0, 0, a, b); };
  const cine = ban() && s.camera === 'cinema' ? DEPART_CINEMA : 0, decale = s.sortie === 'gif' || s.sortie === 'png' ? 0 : cine;
  const o = { dessiner: (c, a, b, u) => scene.dessiner(c, a, b, decale ? (u + decale) % 1 : u, s, s.fond === 'aucun' && s.sortie === 'mp4' ? noir : peindreFond, peindreDevant), largeur: ban() ? w : undefined, w, h, t: Math.min(1, t), duree: s.duree, fps: s.fps, format: s.sortie, usage: s.usage, pose: cine || ANIMATIONS[s.animation].pose, transparent, suivi, stop: () => e.stop };
  try {
    const blob = s.sortie === 'png' ? await X.image(o) : s.sortie === 'gif' ? await X.gif(o) : s.sortie === 'zip' ? await X.sequence(o) : await X.video(o);
    if (resultat) URL.revokeObjectURL(resultat); resultat = URL.createObjectURL(blob); const nom = ban() ? `banniere-${s.format}.${s.sortie}` : `logo-3d${s.sortie === 'gif' ? `-${s.usage}` : ''}.${s.sortie}`;
    const mo = blob.size > 1e6 ? `${(blob.size / 1e6).toFixed(1).replace('.', ',')} Mo` : `${Math.ceil(blob.size / 1e3)} Ko`; const p = document.createElement('p'); p.className = 'aide'; p.textContent = `Dernier fichier : ${nom}, ${mo}`;
    const v = s.sortie === 'zip' ? null : document.createElement(s.sortie === 'mp4' || s.sortie === 'webm' ? 'video' : 'img'); if (v) { v.src = resultat; if (v.tagName === 'VIDEO') Object.assign(v, { autoplay: true, loop: true, muted: true, playsInline: true }); else v.alt = 'Aperçu du fichier créé'; }
    const b = document.createElement('button'); b.type = 'button'; b.className = 'gros second'; b.textContent = 'Télécharger à nouveau'; b.onclick = () => telecharger(blob, nom).catch(() => dire('Le téléchargement a été refusé.'));
    $('#resultat').append(...[v, p, b].filter(Boolean)); await telecharger(blob, nom); dire(`Ton fichier est prêt (${mo}).`);
  } catch (x) { dire(x instanceof X.Annule ? 'Export annulé.' : x?.message || 'L’export a échoué. Essaie une qualité plus basse.'); }
  finally { exportEnCours = null; $('#exporter').disabled = false; $('#avance').hidden = true; t0 = performance.now() - Math.min(1, t) * r.duree * 1000; sale = true; }
}

// --------------------------------------------------------------- demarrage
try { scene = new Scene(); } catch { $('#cadre').innerHTML = '<p style="padding:24px;max-width:36ch">La 3D est désactivée dans ce navigateur. Active l’accélération matérielle ou essaie un autre navigateur.</p>'; throw new Error('WebGL absent'); }
function zones() {
  const z = $('#calque'); z.hidden = !(ban() && r.zones); if (z.hidden) return;
  const n = document.createElement('i'); n.textContent = r.nomApercu || 'Ton pseudo'; const nom = n.innerHTML;
  z.innerHTML = { profil: `<div class="fiche"><b>${nom}</b><span>${nom.toLowerCase()} · en ligne</span></div><div class="av"><canvas width="240" height="240"></canvas></div><i class="point"></i>`, serveur: `<div class="haut">${nom}</div><div class="salons"><span># général</span><span># annonces</span><span># médias</span></div>`, invitation: '<div class="carte">carte<br>d’invitation</div>' }[r.format] ?? '';
  const c = z.querySelector('canvas'), v = scene?.vignette; if (c && v) { const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 240, 240); g.addColorStop(0, r.haloCouleur); g.addColorStop(1, '#0b0616'); x.fillStyle = g; x.fillRect(0, 0, 240, 240); const k = 150 / Math.max(v.width, v.height); x.drawImage(v, 120 - v.width * k / 2, 120 - v.height * k / 2, v.width * k, v.height * k); }
}
/** Change d'onglet principal. Chaque onglet retrouve ses reglages et sa derniere page ouverte. */
function passer(m) {
  if (exportEnCours) { dire('Attends la fin de l’export, ou annule-le.'); return; }
  mode = m; r = etats[m]; document.body.classList.toggle('banniere', ban());
  onglets.forEach((b, i) => { b.hidden = !ban() && ['Format', 'Textes'].includes(NOMS[i]); }); onglet(ouvert[m]); $('#resultat').replaceChildren(); vue.setAttribute('aria-label', ban() ? 'Aperçu de la bannière. Glisse un élément pour le déplacer.' : 'Aperçu du logo en 3D. Glisse pour le tourner.');
  fondCache = null; t0 = performance.now() - t * r.duree * 1000; cadrer(); afficher();
}
const lireHash = () => { if (scene.formes && document.body.classList.contains('outil')) return; passer(location.hash === '#banniere' ? 'banniere' : 'logo'); };
new ResizeObserver(cadrer).observe($('#cadre')); lireHash(); pause(enPause); addEventListener('hashchange', lireHash); B.chargerPolices().then(() => { sale = true; });
const local = async (u, nom) => { const b = await (await fetch(u)).blob(); return chargerImage(new File([b], nom, { type: nom.endsWith('svg') ? 'image/svg+xml' : 'image/jpeg' })); };
local('assets/fond-zhaak.jpg', 'fond.jpg').then((i) => { fondZhaak = i; sale = true; }).catch(() => null);
local('assets/logo-zhaak.svg', 'logo.svg').then((i) => { if (!logoImage) { logoImage = i; for (const e of Object.values(etats)) e.retirer = false; refaireLogo(); } tour(); }).catch(() => { dire('Importe un logo pour commencer.'); tour(); });
self.studio = { scene, get r() { return r; }, changer, passer, importerLogo, importerFond, exporter };

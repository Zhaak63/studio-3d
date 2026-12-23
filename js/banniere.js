// Tout ce qui est propre aux bannieres Discord : formats, modeles, textes, decor et camera.
import { finale } from './cinema.js';
const tau = Math.PI * 2;

/** w x h : taille du PNG et des videos. gif : largeur du GIF, la taille conseillee par Discord. */
export const FORMATS_B = {
  profil: { nom: 'Profil', w: 1360, h: 480, gif: 680, aide: 'Bannière de ton profil. Il faut Nitro.' },
  serveur: { nom: 'Serveur', w: 1920, h: 1080, gif: 960, aide: 'En haut de la liste des salons. Image fixe au boost niveau 2, animée au niveau 3.' },
  invitation: { nom: 'Invitation', w: 1920, h: 1080, gif: 960, aide: 'Fond de la page d’invitation. Boost niveau 1, image fixe seulement.' },
  evenement: { nom: 'Événement', w: 1600, h: 640, gif: 800, aide: 'Couverture d’un événement du serveur. Image fixe.' },
  embed: { nom: 'Embed', w: 1500, h: 500, gif: 900, aide: 'Bannière dans un message de bot, fixe ou animée.' },
};
export const POLICES = {
  duo: { nom: 'Zhaak', css: ['italic 800', 'italic 300'], f: 'P' }, gras: { nom: 'Gras italique', css: ['italic 800'], f: 'P' }, fin: { nom: 'Fin italique', css: ['italic 300'], f: 'P' },
  droit: { nom: 'Droit', css: ['600'], f: 'P' }, affiche: { nom: 'Affiche', css: ['400'], f: 'Anton' }, techno: { nom: 'Techno', css: ['800'], f: 'Orbitron' }, manuscrit: { nom: 'Manuscrit', css: ['400'], f: 'Pacifico' },
};
export const EFFETS = { aucun: 'Simple', lueur: 'Lueur', contour: 'Contour', ombre: 'Ombre' };
export const ANIM_TEXTE = { aucune: 'Fixe', brille: 'Reflet', flotte: 'Flottement', vague: 'Vague', recul: 'Avec le recul' };
export const CAMERAS = {
  cinema: { nom: 'Cinéma', f: () => ({ z: 0, x: 0, y: 0 }) },
  aucune: { nom: 'Fixe', f: () => ({ z: 0, x: 0, y: 0 }) },
  zoom: { nom: 'Zoom lent', f: (t) => ({ z: (1 - Math.cos(t * tau)) / 2, x: 0, y: 0 }) },
  travelling: { nom: 'Travelling', f: (t) => ({ z: 0.35, x: Math.sin(t * tau), y: 0 }) },
  derive: { nom: 'Dérive', f: (t) => ({ z: 0.35 + Math.sin(t * tau) * 0.2, x: Math.cos(t * tau) * 0.8, y: Math.sin(t * tau) * 0.8 }) },
};

/** Reglages de depart de l'onglet Banniere. */
export const DEFAUT_B = {
  format: 'profil', sortie: 'gif', animation: 'fixe', duree: 8, intensite: 60, taille: 78, posX: 12, posY: -6, fond: 'motif', fondA: '#7a2bff', fondB: '#07040d', logoVisible: true, zones: true, nomApercu: 'Zhaak', modele: 'cinema', halo: 45, ombre: 0, arete: 80, lueur: 'respire', lumiereTourne: true, vfx: 'aucun', vfxCouleur: '#b48cff', vfxForce: 50,
  t1: '', t1police: 'duo', t1taille: 22, t1couleur: '#f1f1f1', t1x: 50, t1y: 50, t1effet: 'aucun', t2: '', t2police: 'fin', t2taille: 9, t2couleur: '#f1f1f1', t2x: 50, t2y: 70, t2effet: 'aucun', aligne: 'center', texteAnim: 'aucune',
  camera: 'cinema', camForce: 50, reperes: false, repTextes: 'hugoprch.fr | discord.gg/zhaak | zhaak.fr | | Copyright 2027 | Developper & Designer', grille: 0, particules: 15, rayons: 0, grain: 0, vignette: 35, decoCouleur: '#ffffff',
};
const calme = { grille: 0, particules: 0, rayons: 0, grain: 0, vignette: 0, reperes: false, texteAnim: 'aucune', aligne: 'center', t1effet: 'aucun', t2effet: 'aucun', logoVisible: true, decoCouleur: '#ffffff', fondFlou: 0, fondSombre: 0, fondZoom: 100, animation: 'balance', intensite: 60, posY: 0, halo: 35, ombre: 30, haloCouleur: '#8a3dff', duree: 4, arete: 0, lueur: 'continue', lumiereTourne: false, vfx: 'aucun' };
const film = { ...calme, animation: 'fixe', camera: 'cinema', duree: 8, taille: 78, posX: 12, posY: -6, fond: 'motif', fondB: '#07040d', halo: 45, ombre: 0, arete: 80, lumiereTourne: true, vignette: 35, particules: 15, texteAnim: 'recul', t1police: 'duo', t1taille: 13, t1couleur: '#f1f1f1', t1x: 56, t1y: 88, t2police: 'droit', t2taille: 6, t2couleur: '#d9ccff', t2x: 56, t2y: 95 };
/** Un modele place les elements. Les mots deja ecrits sont gardes, sinon on met ceux de l'exemple. */
export const MODELES = {
  cinema: { nom: 'Cinéma', r: { ...film, fondA: '#7a2bff', haloCouleur: '#8a3dff', lueur: 'respire' }, vide: true },
  orage: { nom: 'Cinéma orage', r: { ...film, fondA: '#1f5bff', haloCouleur: '#3d7bff', lueur: 'flash', vfx: 'tempete', vfxCouleur: '#8fc0ff', vfxForce: 70 }, vide: true },
  braise: { nom: 'Cinéma braise', r: { ...film, fondA: '#ff2a1f', haloCouleur: '#ff2438', lueur: 'coeur', vfx: 'etincelles', vfxCouleur: '#ff9a4a', vfxForce: 60 }, vide: true },
  signature: { nom: 'Signature', r: { ...calme, fond: 'zhaak', taille: 62, posX: 0, posY: -1, reperes: true, particules: 25, vignette: 20, camera: 'zoom', camForce: 50 }, vide: true },
  pseudo: { nom: 'Logo et pseudo', r: { ...calme, fond: 'zhaak', taille: 46, posX: 71, posY: -4, aligne: 'left', t1police: 'duo', t1taille: 25, t1couleur: '#f1f1f1', t1x: 36.5, t1y: 39, t2police: 'droit', t2taille: 7, t2couleur: '#d9ccff', t2x: 37.5, t2y: 60, particules: 35, vignette: 25, camera: 'travelling', camForce: 40 }, ex: ['Zhaak', 'Développeur & Designer'] },
  titre: { nom: 'Grand titre', r: { ...calme, fond: 'aurore', fondA: '#7a35f2', fondB: '#12061f', logoVisible: false, t1police: 'affiche', t1taille: 42, t1couleur: '#ffffff', t1x: 64, t1y: 42, t2police: 'droit', t2taille: 9, t2couleur: '#e0d0ff', t2x: 64, t2y: 73, texteAnim: 'brille', grain: 25, camera: 'aucune' }, ex: ['ZHAAK', 'discord.gg/zhaak'] },
  live: { nom: 'En live', r: { ...calme, fond: 'aurore', fondA: '#ff2f6d', fondB: '#1d0630', taille: 44, posX: 72, posY: -4, aligne: 'left', t1police: 'techno', t1taille: 18, t1couleur: '#ffffff', t1x: 37, t1y: 38, t1effet: 'lueur', t2police: 'droit', t2taille: 9, t2couleur: '#ffd3e0', t2x: 37.5, t2y: 61, rayons: 45, particules: 30, texteAnim: 'flotte', camera: 'derive', camForce: 40, animation: 'pulse' }, ex: ['EN LIVE', 'twitch.tv/ta-chaine'] },
  neon: { nom: 'Néon', r: { ...calme, fond: 'uni', fondA: '#07030f', taille: 44, posX: 72, posY: -4, aligne: 'left', t1police: 'techno', t1taille: 19, t1couleur: '#b48cff', t1x: 37, t1y: 38, t1effet: 'contour', t2police: 'techno', t2taille: 5.8, t2couleur: '#5ee7ff', t2x: 37.5, t2y: 61, t2effet: 'lueur', grille: 45, particules: 40, vignette: 45, decoCouleur: '#8f5bff', camera: 'zoom', camForce: 60, animation: 'orbite' }, ex: ['ZHAAK', 'GAMING · DEV · DESIGN'] },
  epure: { nom: 'Épuré', r: { ...calme, fond: 'degrade', fondA: '#1a1030', fondB: '#07040d', fondAngle: 120, taille: 44, posX: 72, aligne: 'left', t1police: 'fin', t1taille: 23, t1couleur: '#f1f1f1', t1x: 37, t1y: 41, t2police: 'droit', t2taille: 7.5, t2couleur: '#a99bc4', t2x: 37.5, t2y: 61, grain: 30, camera: 'aucune', animation: 'flotte' }, ex: ['Zhaak', 'hugoprch.fr'] },
};
/** Echelle commune : en 16:9 la hauteur ne suffit pas, c'est la largeur qui limite. */
export const echelle = (w, h) => Math.min(1, w * 480 / 1360 / h);
/** Place un modele. Hors du profil, pas d'avatar a eviter : on utilise toute la largeur. */
export function placer(modele, format) {
  const r = { ...(MODELES[modele] ?? MODELES.signature).r }; if (format === 'profil') return r; const n = (v, k) => Math.round(v * k * 2) / 2;
  if (r.aligne === 'left') Object.assign(r, { t1x: 7, t2x: 7.5, posX: 56, taille: n(r.taille, 1.4), t1taille: n(r.t1taille, 1.35), t2taille: n(r.t2taille, 1.35) }); else if (r.t1x) Object.assign(r, { t1x: 50, t2x: 50, t1taille: n(r.t1taille, 1.15) });
  if (modele === 'signature') r.taille = 76; if (r.camera === 'cinema') Object.assign(r, { posX: 0, posY: format === 'serveur' ? 8 : 0, taille: 96 }); return r;
}
/** Fond de cinema : une lueur, et la silhouette du logo repetee tres discretement. */
export function motif(ctx, w, h, t, a, b, logo, eclat) {
  ctx.fillStyle = b; ctx.fillRect(0, 0, w, h); const g = ctx.createRadialGradient(w * 0.56, h * 0.42, 0, w * 0.56, h * 0.42, w * 0.55); g.addColorStop(0, rgba(a, 0.5 * eclat)); g.addColorStop(0.45, rgba(a, 0.17 * eclat)); g.addColorStop(1, rgba(a, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); if (!logo) return;
  const p = Math.min(h, w * 0.36) * 0.27, k = p * 0.52 / Math.max(logo.width, logo.height), lw = logo.width * k, lh = logo.height * k; ctx.save(); ctx.globalAlpha = 0.055; ctx.translate(w / 2, h / 2); ctx.rotate(-0.2); const n = Math.ceil(Math.hypot(w, h) / p / 2) + 2, d = (t % 1) * p * 2; for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) ctx.drawImage(logo, x * p + (y & 1 ? p / 2 : 0) - lw / 2 + d - p, y * p * 0.8 - lh / 2, lw, lh); ctx.restore();
}
export const chargerPolices = () => Promise.all(Object.values(POLICES).flatMap((p) => p.css.map((c) => document.fonts.load(`${c} 40px ${p.f}`, 'Aé')))).catch(() => null);

// ------------------------------------------------------------------- fond
export function aurore(ctx, w, h, t, a, b) {
  ctx.fillStyle = b; ctx.fillRect(0, 0, w, h); const m = Math.max(w, h); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [x, y, r, p, f] of [[0.15, 0.2, 0.5, 0, 0.75], [0.8, 0.1, 0.42, 0.3, 0.5], [0.55, 0.95, 0.5, 0.6, 0.6], [1, 0.8, 0.35, 0.8, 0.35]]) {
    const u = (t + p) * tau, cx = (x + Math.cos(u) * 0.09) * w, cy = (y + Math.sin(u) * 0.2) * h, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * m);
    g.addColorStop(0, rgba(a, f)); g.addColorStop(0.5, rgba(a, f * 0.32)); g.addColorStop(1, rgba(a, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
}
const rgba = (c, a) => `rgb(${parseInt(c.slice(1, 3), 16)} ${parseInt(c.slice(3, 5), 16)} ${parseInt(c.slice(5, 7), 16)} / ${a})`;
const hasard = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

/** Ce qui passe derriere le logo. */
export function decorDerriere(ctx, w, h, t, r) {
  const c = r.decoCouleur; ctx.save();
  if (r.grille > 0) { ctx.strokeStyle = rgba(c, r.grille / 100 * 0.45); ctx.lineWidth = Math.max(0.7, h / 480); const p = h / 9; ctx.beginPath(); for (let x = (w / 2) % p; x < w; x += p) { ctx.moveTo(x, 0); ctx.lineTo(x, h); } for (let y = p / 2; y < h; y += p) { ctx.moveTo(0, y); ctx.lineTo(w, y); } ctx.stroke(); }
  if (r.rayons > 0) {
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 3; i++) { const l = (0.1 + i * 0.05) * w, x = ((t + i / 3) % 1) * (w + h + l * 2) - h - l, a = r.rayons / 100 * (0.4 - i * 0.09); const g = ctx.createLinearGradient(x, 0, x + l, 0); g.addColorStop(0, rgba(c, 0)); g.addColorStop(0.5, rgba(c, a)); g.addColorStop(1, rgba(c, 0)); ctx.save(); ctx.transform(1, 0, -0.7, 1, h * 0.7, 0); ctx.fillStyle = g; ctx.fillRect(x, 0, l, h); ctx.restore(); }
    ctx.globalCompositeOperation = 'source-over';
  }
  if (r.vignette > 0) { const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, Math.hypot(w, h) / 2); g.addColorStop(0, 'rgb(0 0 0 / 0)'); g.addColorStop(1, `rgb(0 0 0 / ${r.vignette / 100})`); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
  if (r.reperes) reperes(ctx, w, h, r);
  ctx.restore();
}
function reperes(ctx, w, h, r) {
  const u = h / 500 * echelle(w, h), gx = Math.min(w * 0.077, h * 0.24), x0 = gx, x1 = w - gx, y0 = h * 0.265, y1 = h * 0.73; const c = r.decoCouleur;
  ctx.save(); ctx.beginPath(); ctx.rect(0, y0, x0, y1 - y0); ctx.rect(x1, y0, gx, y1 - y0); ctx.clip(); ctx.strokeStyle = rgba(c, 0.2); ctx.lineWidth = 3.2 * u; ctx.beginPath(); for (let y = y0 - w; y < y1 + w; y += 12 * u) { ctx.moveTo(0, y); ctx.lineTo(w, y + w * 0.6); } ctx.stroke(); ctx.restore();
  ctx.strokeStyle = rgba(c, 0.75); ctx.lineWidth = Math.max(0.7, 1.3 * u); ctx.setLineDash([9 * u, 7 * u]); ctx.beginPath(); for (const y of [y0, y1]) { ctx.moveTo(0, y); ctx.lineTo(w, y); } for (const x of [x0, x1]) { ctx.moveTo(x, 0); ctx.lineTo(x, h); } ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = c; ctx.lineWidth = 2 * u; ctx.beginPath(); for (const x of [x0, x1]) for (const y of [y0, y1]) { ctx.moveTo(x - 8 * u, y); ctx.lineTo(x + 8 * u, y); ctx.moveTo(x, y - 8 * u); ctx.lineTo(x, y + 8 * u); } ctx.stroke();
  ctx.fillStyle = c; ctx.font = `500 ${17 * u}px P`; const m = r.repTextes.split('|').map((s) => s.trim());
  [['left', x0 + 9 * u, y0 - 11 * u], ['center', w / 2, y0 - 11 * u], ['right', x1 - 9 * u, y0 - 11 * u], ['left', x0 + 9 * u, y1 + 22 * u], ['center', w / 2, y1 + 22 * u], ['right', x1 - 9 * u, y1 + 22 * u]].forEach(([a, x, y], i) => { if (m[i]) { ctx.textAlign = a; ctx.fillText(m[i], x, y); } });
}

/** Ce qui passe devant le logo : particules, textes, grain. @returns les zones des textes, pour les deplacer. */
export function decorDevant(ctx, w, h, t, r) {
  ctx.save();
  if (r.particules > 0) {
    const n = Math.round(r.particules * 0.9 * Math.max(1, w / h / 2));
    for (let i = 0; i < n; i++) { const v = 1 + Math.floor(hasard(i + 0.5) * 2), y = ((hasard(i) - t * v) % 1 + 1) % 1, x = hasard(i + 99) + Math.sin((t + hasard(i + 7)) * tau) * 0.012, s = (0.0025 + hasard(i + 31) ** 3 * 0.011) * h, a = (0.25 + 0.6 * hasard(i + 63)) * (0.6 + 0.4 * Math.sin((t * 2 + hasard(i + 5)) * tau)) * Math.min(1, Math.min(y, 1 - y) * 7); ctx.fillStyle = rgba(r.decoCouleur, a); ctx.beginPath(); ctx.arc(x * w, y * h, s, 0, tau); ctx.fill(); }
  }
  const zones = {}; for (const k of ['t2', 't1']) if (r[k].trim()) zones[k] = ecrire(ctx, w, h, t, r, k);
  if (r.grain > 0) { ctx.globalAlpha = r.grain / 100 * 0.35; ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = ctx.createPattern(bruit(), 'repeat'); ctx.fillRect(0, 0, w, h); }
  ctx.restore(); return zones;
}
let tuile; function bruit() { if (!tuile) { tuile = document.createElement('canvas'); tuile.width = tuile.height = 256; const x = tuile.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = hasard(i) * 255; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); } return tuile; }

function ecrire(ctx, w, h, t, r, k, forcer) {
  const p = POLICES[r[`${k}police`]] ?? POLICES.gras, ech = forcer ?? echelle(w, h), s = r[`${k}taille`] / 100 * h * ech, mot = r[k]; let bouts = [[mot.replaceAll('|', ''), 0]];
  if (p.css.length > 1) { const lettres = [...mot]; const i = lettres.indexOf('|') >= 0 ? lettres.indexOf('|') : Math.ceil(lettres.length * 0.55); const suite = lettres.slice(i).join('').replaceAll('|', ''); bouts = [[lettres.slice(0, i).join(''), 0], [suite, 1]].filter((b) => b[0]); }
  const police = (i) => { ctx.font = `${p.css[i]} ${s}px ${p.f}`; }; ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; if ('letterSpacing' in ctx) ctx.letterSpacing = p.f === 'P' && s > h * ech * 0.12 ? `${-s * 0.03}px` : '0px';
  let L = 0; for (const b of bouts) { police(b[1]); b[2] = ctx.measureText(b[0]).width; L += b[2]; }
  const max = w * 0.96; const reduit = L > max ? max / L : 1; const x0 = r[`${k}x`] / 100 * w - (r.aligne === 'center' ? L * reduit / 2 : r.aligne === 'right' ? L * reduit : 0); const dy = r.texteAnim === 'flotte' ? Math.sin((t + (k === 't2' ? 0.12 : 0)) * tau) * h * 0.018 : 0; const y0 = (0.5 + (r[`${k}y`] / 100 - 0.5) * ech) * h + dy;
  if (r.texteAnim === 'recul' && r.camera === 'cinema') ctx.globalAlpha = finale(t);
  ctx.translate(x0, y0); ctx.scale(reduit, reduit); const c = r[`${k}couleur`], e = r[`${k}effet`]; let encre = c;
  if (r.texteAnim === 'brille') { const clair = parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16) > 600; const x = (t * 2.2 - 0.6) * L, g = ctx.createLinearGradient(x - s * 0.6, 0, x + s * 0.6, s * 0.35); g.addColorStop(0, c); g.addColorStop(0.5, clair ? '#a06bff' : '#ffffff'); g.addColorStop(1, c); encre = g; }
  ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(1, s * 0.028); ctx.fillStyle = ctx.strokeStyle = encre; if (e === 'lueur' || e === 'contour') { ctx.shadowColor = c; ctx.shadowBlur = s * (e === 'lueur' ? 0.45 : 0.22); } if (e === 'ombre') { ctx.shadowColor = 'rgb(0 0 0 / .65)'; ctx.shadowBlur = s * 0.12; ctx.shadowOffsetY = s * 0.06; }
  const tracer = (m, x, y) => { if (e === 'contour') ctx.strokeText(m, x, y); else { ctx.fillText(m, x, y); if (e === 'lueur') ctx.fillText(m, x, y); } };
  let x = 0; const bas = s * 0.35; for (const [m, i, l] of bouts) { police(i); if (r.texteAnim === 'vague') { let q = 0; const ls = [...m]; ls.forEach((ch, n) => { tracer(ch, x + ctx.measureText(ls.slice(0, n).join('')).width, bas + Math.sin((t * 2 - (x + q) / (s * 5)) * tau) * s * 0.09); q += ctx.measureText(ch).width; }); } else tracer(m, x, bas); x += l; }
  ctx.restore(); return [x0, y0 - s * 0.6, L * reduit, s * 1.2];
}

/** Un mot dessine a plat, en grand, pour etre mis en 3D. */
export function dessinerMot(mot, police) {
  const r = { t1: mot, t1police: police, t1taille: 100, t1couleur: '#ffffff', t1x: 50, t1y: 50, t1effet: 'aucun', aligne: 'center', texteAnim: 'aucune' }; const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 400 + [...mot].length * 420; c.height = 700; x.translate(0, 100); ecrire(x, c.width, 500, 0, { ...r, t1taille: 78 }, 't1', 1);
  return Object.assign(c, { naturalWidth: c.width, naturalHeight: c.height });
}

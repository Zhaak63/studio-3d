// Les exports, image par image : rien n'est capture en temps reel, donc aucune saccade.
import { toile } from './contour.js?v=1798063450';
const lib = () => import('../vendor/export.js');
const pair = (n) => Math.round(n / 2) * 2;
const attendre = () => new Promise((r) => setTimeout(r));
export class Annule extends Error {}
const blobDe = (c) => new Promise((ok, non) => c.toBlob((b) => (b ? ok(b) : non(new Error('L’image n’a pas pu être créée.'))), 'image/png'));

export async function image({ dessiner, w, h, t }) { const c = toile(w, h); dessiner(c.getContext('2d'), c.width, c.height, t); return blobDe(c); }

export async function video({ dessiner, w, h, duree, fps, format, transparent, suivi, stop }) {
  if (!('VideoEncoder' in window)) throw new Error('Ce navigateur ne sait pas créer de vidéo. Utilise Chrome, Edge ou un Safari récent, ou choisis GIF.');
  const L = await lib(); w = pair(w); h = pair(h); const codec = format === 'mp4' ? 'avc' : 'vp9';
  if (!await L.canEncodeVideo(codec, { width: w, height: h, bitrate: L.QUALITY_HIGH })) throw new Error(format === 'mp4' ? 'Le MP4 n’est pas pris en charge ici à cette taille. Essaie WebM ou une taille plus petite.' : 'Le WebM n’est pas pris en charge ici. Essaie MP4 ou GIF.');
  const c = toile(w, h), ctx = c.getContext('2d');
  const out = new L.Output({ format: format === 'mp4' ? new L.Mp4OutputFormat({ fastStart: 'in-memory' }) : new L.WebMOutputFormat(), target: new L.BufferTarget() });
  const src = new L.CanvasSource(c, { codec, bitrate: L.QUALITY_HIGH, alpha: transparent ? 'keep' : 'discard' }); out.addVideoTrack(src, { frameRate: fps });
  await out.start(); const n = Math.round(duree * fps);
  for (let i = 0; i < n; i++) {
    if (stop()) { await out.cancel(); throw new Annule(); }
    dessiner(ctx, w, h, i / n); await src.add(i / fps, 1 / fps); suivi((i + 1) / n); if (i % 4 === 0) await attendre();
  }
  await out.finalize(); return new Blob([out.target.buffer], { type: format === 'mp4' ? 'video/mp4' : 'video/webm' });
}

// Les limites de Discord, avec un peu de marge. `carre` impose un format 1:1, `fixe` une taille exacte.
export const GIFS = {
  message: { nom: 'Message', cote: 480, max: 9.5e6, aide: 'Pour l’envoyer dans un salon. Toujours moins de 10 Mo.' },
  avatar: { nom: 'Avatar, serveur', cote: 320, max: 7.5e6, carre: true, aide: 'Photo de profil (avec Nitro) ou icône de serveur (boost niveau 1). Le logo est visible même sans passer la souris.' },
  emoji: { nom: 'Emoji', cote: 128, max: 250e3, carre: true, grand: true, aide: 'Moins de 256 Ko, en 128 × 128, logo agrandi. Mieux avec un fond transparent.' },
  sticker: { nom: 'Sticker', cote: 320, max: 500e3, carre: true, fixe: true, grand: true, aide: 'Moins de 512 Ko, en 320 × 320, logo agrandi. Mieux avec un fond transparent.' },
  banniere: { nom: 'Bannière', cote: 680, max: 9.5e6, fixe: true, cache: true, aide: 'Bannière animée, toujours sous 10 Mo.' },
};

/** Cree le GIF, et recommence un cran plus leger tant qu'il depasse la limite. */
export async function gif({ dessiner: peindre, pose = 0, largeur, w, h, duree, transparent, usage, suivi, stop }) {
  // Discord montre la premiere image tant qu'on ne survole pas : le GIF demarre donc sur le logo visible.
  const dessiner = (ctx, a, b, t) => peindre(ctx, a, b, (t + pose) % 1);
  const L = await lib(); const but = GIFS[usage] ?? GIFS.message; const forme = but.carre ? [1, 1] : [w / Math.max(w, h), h / Math.max(w, h)];
  // Un cran = [duree d'une image en 1/100 s, couleurs, ecart de couleur ignore, taille].
  const crans = [[4, 255, 10, 1], [5, 255, 14, 1], [6, 192, 20, 1], [8, 128, 26, 1], [8, 96, 32, 0.85], [10, 64, 38, 0.75], [10, 48, 44, 0.65], [12, 32, 52, 0.55], [14, 24, 60, 0.45], [20, 16, 70, 0.4]];
  let c = 0;
  for (;;) {
    const [pas, couleurs, ecart, taille] = crans[c]; const cote = (largeur ?? but.cote) * (but.fixe ? 1 : taille);
    const r = await essai(L, { trame: usage === 'banniere' && !transparent ? [14, 14, 12, 12, 10, 0][Math.min(c, 5)] : 0, dessiner, w: Math.round(forme[0] * cote), h: Math.round(forme[1] * cote), n: Math.max(2, Math.round(duree * 100 / pas)), pas, couleurs, ecart, transparent, max: but.max, suivi: (x) => suivi(x, c), stop });
    if (r.octets) return new Blob([r.octets], { type: 'image/gif' });
    if (c === crans.length - 1) throw new Error('Impossible de passer sous la limite de Discord. Raccourcis la durée ou choisis un fond transparent.');
    c = Math.min(crans.length - 1, c + (r.ratio > 4 ? 3 : r.ratio > 2.6 ? 2 : 1));
  }
}

// Trame fixe : elle casse les marches dans les degrades, et comme elle ne bouge pas elle pese peu.
const TRAME = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => v / 15 - 0.5);
async function essai(L, { trame = 0, dessiner, w, h, n, pas, couleurs, ecart, transparent, max, suivi, stop }) {
  const t = toile(w, h), ctx = t.getContext('2d', { willReadFrequently: true }); const lire = (i) => { dessiner(ctx, w, h, i / n); const d = ctx.getImageData(0, 0, w, h).data; if (trame) for (let y = 0, p = 0; y < h; y++) for (let x = 0; x < w; x++, p += 4) { const v = TRAME[(y & 3) * 4 + (x & 3)] * trame; d[p] += v; d[p + 1] += v; d[p + 2] += v; } return d; };
  // Une seule palette pour toute l'animation : le fond ne scintille pas et se compresse bien mieux.
  const vues = Math.min(n, 8); const saut = Math.max(1, Math.floor(w * h * vues / 160000)); const pixels = new Uint8ClampedArray(Math.ceil(w * h * vues / saut) * 4 + 8); let k = 0;
  for (let v = 0; v < vues; v++) { const d = lire(Math.floor(v * n / vues)); for (let p = (v * 7) % saut; p < w * h; p += saut) if (!transparent || d[p * 4 + 3] >= 128) { pixels[k++] = d[p * 4]; pixels[k++] = d[p * 4 + 1]; pixels[k++] = d[p * 4 + 2]; pixels[k++] = 255; } await attendre(); }
  const pal = k ? L.quantize(pixels.slice(0, k), couleurs, { format: 'rgb565' }) : [[0, 0, 0]]; const vide = pal.length; const table = [...pal, [0, 0, 0]];
  const g = L.GIFEncoder(); const montre = new Uint8Array(w * h);
  for (let i = 0; i < n; i++) {
    if (stop()) throw new Annule();
    const d = lire(i); const idx = L.applyPalette(d, pal, 'rgb565');
    for (let p = 0; p < idx.length; p++) {
      if (transparent) { if (d[p * 4 + 3] < 128) idx[p] = vide; continue; } // pas de demi-transparence en GIF
      // Fond opaque : ce qui n'a presque pas change depuis l'image d'avant n'est pas reecrit.
      if (i > 0) { const a = pal[montre[p]]; if (Math.abs(a[0] - d[p * 4]) + Math.abs(a[1] - d[p * 4 + 1]) + Math.abs(a[2] - d[p * 4 + 2]) <= Math.max(ecart, 0) + Math.abs(pal[idx[p]][0] - d[p * 4]) + Math.abs(pal[idx[p]][1] - d[p * 4 + 1]) + Math.abs(pal[idx[p]][2] - d[p * 4 + 2])) { idx[p] = vide; continue; } }
      montre[p] = idx[p];
    }
    g.writeFrame(idx, w, h, { palette: i === 0 ? table : undefined, delay: pas * 10, transparent: transparent || i > 0, transparentIndex: vide, dispose: transparent ? 2 : 1 });
    const poids = g.stream.cursor ?? g.bytesView().length; suivi((i + 1) / n);
    if (poids > max) return { ratio: n / (i + 1) * poids / max };
    if (i === Math.floor(n / 4) && i > 2 && poids / (i + 1) * n > max * 1.6) return { ratio: poids / (i + 1) * n / max }; // inutile d'aller au bout
    await attendre();
  }
  g.finish(); const octets = g.bytes(); return octets.length > max ? { ratio: octets.length / max } : { octets };
}

export async function sequence({ dessiner, w, h, duree, fps, suivi, stop }) {
  const L = await lib(); const c = toile(w, h), ctx = c.getContext('2d'); const n = Math.round(duree * fps); const fichiers = {};
  for (let i = 0; i < n; i++) { if (stop()) throw new Annule(); dessiner(ctx, w, h, i / n); fichiers[`logo-3d-${String(i + 1).padStart(4, '0')}.png`] = [new Uint8Array(await (await blobDe(c)).arrayBuffer()), { level: 0 }]; suivi((i + 1) / n); }
  return new Promise((ok, non) => L.zip(fichiers, (e, d) => (e ? non(e) : ok(new Blob([d], { type: 'application/zip' })))));
}

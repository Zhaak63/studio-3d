// Les exports, image par image : rien n'est capture en temps reel, donc aucune saccade.
import { toile } from './contour.js';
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

export async function gif({ dessiner, w, h, duree, transparent, suivi, stop }) {
  const L = await lib(); const k = Math.min(1, 480 / Math.max(w, h)); w = Math.round(w * k); h = Math.round(h * k);
  const c = toile(w, h), ctx = c.getContext('2d', { willReadFrequently: true }); const g = L.GIFEncoder(); const fps = 25, n = Math.round(duree * fps);
  for (let i = 0; i < n; i++) {
    if (stop()) throw new Annule();
    dessiner(ctx, w, h, i / n); const d = ctx.getImageData(0, 0, w, h).data; let pal, idx;
    if (transparent) {
      // Le GIF n'a pas de demi-transparence : on tranche a la moitie, et une couleur de la palette sert de vide.
      const plein = new Uint8ClampedArray(d.length); let k = 0; for (let p = 0; p < d.length; p += 4) if (d[p + 3] >= 128) { plein[k++] = d[p]; plein[k++] = d[p + 1]; plein[k++] = d[p + 2]; plein[k++] = 255; }
      pal = k ? L.quantize(plein.slice(0, k), 255, { format: 'rgb565' }) : []; const vide = pal.length; pal.push([0, 0, 0]);
      idx = L.applyPalette(d, pal, 'rgb565'); for (let p = 0; p < idx.length; p++) if (d[p * 4 + 3] < 128) idx[p] = vide;
      g.writeFrame(idx, w, h, { palette: pal, delay: 1000 / fps, transparent: true, transparentIndex: vide, dispose: 2 });
    } else { pal = L.quantize(d, 256, { format: 'rgb565' }); idx = L.applyPalette(d, pal, 'rgb565'); g.writeFrame(idx, w, h, { palette: pal, delay: 1000 / fps }); }
    suivi((i + 1) / n); await attendre();
  }
  g.finish(); return new Blob([g.bytes()], { type: 'image/gif' });
}

export async function sequence({ dessiner, w, h, duree, fps, suivi, stop }) {
  const L = await lib(); const c = toile(w, h), ctx = c.getContext('2d'); const n = Math.round(duree * fps); const fichiers = {};
  for (let i = 0; i < n; i++) { if (stop()) throw new Annule(); dessiner(ctx, w, h, i / n); fichiers[`logo-3d-${String(i + 1).padStart(4, '0')}.png`] = [new Uint8Array(await (await blobDe(c)).arrayBuffer()), { level: 0 }]; suivi((i + 1) / n); }
  return new Promise((ok, non) => L.zip(fichiers, (e, d) => (e ? non(e) : ok(new Blob([d], { type: 'application/zip' })))));
}

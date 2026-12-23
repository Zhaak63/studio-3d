// Image -> contours vectoriels. Le logo est lu en transparence, puis suivi au
// sous-pixel (marching squares), ce qui marche pareil pour un SVG ou un PNG.

const TAILLE = 1400; // plus grand cote de travail, en pixels

export async function chargerImage(blob) {
  let source = blob;
  const svg = blob.type === 'image/svg+xml' || /\.svg$/i.test(blob.name ?? '');
  if (svg) {
    // Un SVG sans largeur ni hauteur ne s'affiche pas partout : on les pose.
    const doc = new DOMParser().parseFromString(await blob.text(), 'image/svg+xml');
    const r = doc.documentElement;
    if (r.nodeName.toLowerCase() !== 'svg') throw new Error('Ce fichier SVG est illisible.');
    let [, , w, h] = (r.getAttribute('viewBox') ?? '').split(/[\s,]+/).map(Number);
    if (!(w > 0 && h > 0)) {
      w = parseFloat(r.getAttribute('width')) || 512; h = parseFloat(r.getAttribute('height')) || 512;
      r.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }
    const k = TAILLE / Math.max(w, h);
    r.setAttribute('width', w * k); r.setAttribute('height', h * k);
    source = new Blob([new XMLSerializer().serializeToString(doc)], { type: 'image/svg+xml' });
  }
  const url = URL.createObjectURL(source);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (!img.naturalWidth) throw new Error();
    return img;
  } catch { throw new Error('Impossible de lire cette image. Essaie un PNG, un SVG, un WebP ou un JPG.'); }
  finally { setTimeout(() => URL.revokeObjectURL(url), 10000); }
}

export function toile(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

/** Dessine le logo a la taille de travail, recadre sur ce qui est visible. */
export function preparer(img, { retirerFond = 'auto', tolerance = 40 } = {}) {
  const k = TAILLE / Math.max(img.naturalWidth, img.naturalHeight);
  const c = toile(img.naturalWidth * k, img.naturalHeight * k);
  const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high';
  x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height);
  let transparents = 0;
  for (let i = 3; i < d.data.length; i += 4) if (d.data[i] < 128) transparents++;
  const opaque = transparents < d.data.length / 4 * 0.005;
  const retire = retirerFond === 'auto' ? opaque : retirerFond;
  if (retire) { enleverFond(d, tolerance); x.putImageData(d, 0, 0); }

  let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
  for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) if (d.data[(y * c.width + i) * 4 + 3] > 100) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) throw new Error(retire ? 'Il ne reste rien après avoir retiré le fond. Baisse la tolérance ou décoche l’option.' : 'Cette image est entièrement transparente.');
  const marge = 6;
  const r = toile(x1 - x0 + 1 + marge * 2, y1 - y0 + 1 + marge * 2);
  r.getContext('2d').drawImage(c, marge - x0, marge - y0);
  return { canvas: r, opaque, retire };
}

/** Part des bords et efface la couleur du fond, avec un bord adouci. */
function enleverFond({ data, width: w, height: h }, tol) {
  const coins = [0, w - 1, (h - 1) * w, h * w - 1].map((p) => [data[p * 4], data[p * 4 + 1], data[p * 4 + 2]]);
  const ecart = (p) => { let m = 1e9; for (const c of coins) m = Math.min(m, Math.hypot(data[p * 4] - c[0], data[p * 4 + 1] - c[1], data[p * 4 + 2] - c[2])); return m; };
  const vu = new Uint8Array(w * h); const pile = [];
  const voir = (p) => { if (!vu[p]) { vu[p] = 1; pile.push(p); } };
  for (let i = 0; i < w; i++) { voir(i); voir((h - 1) * w + i); }
  for (let j = 0; j < h; j++) { voir(j * w); voir(j * w + w - 1); }
  while (pile.length) {
    const p = pile.pop(); const e = ecart(p);
    if (e > tol * 2) continue;
    data[p * 4 + 3] = e <= tol ? 0 : Math.round(data[p * 4 + 3] * (e - tol) / tol);
    if (e > tol) continue;
    const i = p % w;
    if (i > 0) voir(p - 1); if (i < w - 1) voir(p + 1); if (p >= w) voir(p - w); if (p < w * (h - 1)) voir(p + w);
  }
}

/** Etale les couleurs hors du logo : les cotes de la 3D reprennent celles du bord. */
export function etalerCouleurs(source) {
  const w = source.width, h = source.height; const c = toile(w, h); const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(source, 0, 0);
  // Le bord est melange avec l'ancien fond : on ne garde que les couleurs un peu en dedans.
  const d = x.getImageData(0, 0, w, h); let a = new Float32Array(w * h); for (let i = 0; i < a.length; i++) a[i] = d.data[i * 4 + 3] / 255;
  a = flou(a, w, h, 3); for (let i = 0; i < a.length; i++) d.data[i * 4 + 3] = a[i] > 0.985 ? 255 : 0;
  x.putImageData(d, 0, 0);
  x.globalCompositeOperation = 'destination-over';
  for (const r of [1, 1, 1, 2, 2, 3, 5, 9, 16, 30, 60]) {
    const copie = toile(c.width, c.height); copie.getContext('2d').drawImage(c, 0, 0);
    for (let a = 0; a < 8; a++) x.drawImage(copie, Math.cos(a * Math.PI / 4) * r, Math.sin(a * Math.PI / 4) * r);
  }
  x.drawImage(source, 0, 0); // details trop fins pour avoir un interieur
  return c;
}

/** Relief : une carte de normales qui bombe la face avant. */
export function carteRelief(source) {
  const k = 512 / Math.max(source.width, source.height); const w = Math.round(source.width * k), h = Math.round(source.height * k);
  const c = toile(w, h); const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(source, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h); let a = new Float32Array(w * h);
  for (let i = 0; i < a.length; i++) a[i] = d.data[i * 4 + 3] / 255;
  const total = new Float32Array(a.length);
  for (const r of [3, 7, 15]) { a = flou(flou(a, w, h, r), w, h, r); for (let i = 0; i < a.length; i++) total[i] += a[i] * r; }
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) {
    const g = (total[y * w + Math.min(w - 1, i + 1)] - total[y * w + Math.max(0, i - 1)]) * 0.7;
    const v = (total[Math.min(h - 1, y + 1) * w + i] - total[Math.max(0, y - 1) * w + i]) * 0.7;
    const n = Math.hypot(g, v, 1); const p = (y * w + i) * 4;
    d.data[p] = 127.5 - g / n * 127.5; d.data[p + 1] = 127.5 + v / n * 127.5; d.data[p + 2] = 127.5 + 127.5 / n; d.data[p + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  return c;
}
function flou(s, w, h, r) {
  const t = new Float32Array(s.length), o = new Float32Array(s.length), n = 2 * r + 1;
  for (let y = 0; y < h; y++) { let m = 0; for (let i = -r; i < w; i++) { if (i + r < w) m += s[y * w + i + r]; if (i - r - 1 >= 0) m -= s[y * w + i - r - 1]; if (i >= 0) t[y * w + i] = m / n; } }
  for (let i = 0; i < w; i++) { let m = 0; for (let y = -r; y < h; y++) { if (y + r < h) m += t[(y + r) * w + i]; if (y - r - 1 >= 0) m -= t[(y - r - 1) * w + i]; if (y >= 0) o[y * w + i] = m / n; } }
  return o;
}

// Pour chaque cas, les segments « bord -> bord », l'interieur toujours a droite. 0 haut, 1 droite, 2 bas, 3 gauche.
const CAS = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[1, 0]], [[3, 2], [1, 0]], [[2, 0]], [[3, 0]], [[0, 3]], [[0, 2]], [[0, 3], [2, 1]], [[0, 1]], [[1, 3]], [[1, 2]], [[2, 3]], []];

/** @returns {{ contour: number[][], trous: number[][][] }[]} */
export function tracer(source) {
  const w = source.width, h = source.height;
  const d = source.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
  let a = new Float32Array(w * h);
  for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3] / 255;
  a = flou(a, w, h, 1);
  for (let i = 0; i < w; i++) a[i] = a[(h - 1) * w + i] = 0;
  for (let j = 0; j < h; j++) a[j * w] = a[j * w + w - 1] = 0;
  const S = 0.5; const suite = new Map(); const points = new Map();
  const bord = (x, y, c) => { // identifiant d'arete et point interpole
    const horizontal = c === 0 || c === 2; const i = c === 1 ? x + 1 : x, j = c === 2 ? y + 1 : y;
    const id = (j * w + i) * 2 + (horizontal ? 0 : 1);
    if (!points.has(id)) { const p = a[j * w + i], q = horizontal ? a[j * w + i + 1] : a[(j + 1) * w + i]; const t = (S - p) / (q - p || 1e-6); points.set(id, horizontal ? [i + t, j] : [i, j + t]); }
    return id;
  };
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const p = y * w + x; const n = (a[p] > S ? 8 : 0) | (a[p + 1] > S ? 4 : 0) | (a[p + w + 1] > S ? 2 : 0) | (a[p + w] > S ? 1 : 0);
    if (n === 0 || n === 15) continue;
    for (const [de, vers] of CAS[n]) suite.set(bord(x, y, de), bord(x, y, vers));
  }
  const boucles = [];
  while (suite.size) {
    const debut = suite.keys().next().value; const l = []; let e = debut;
    while (suite.has(e)) { l.push(points.get(e)); const s = suite.get(e); suite.delete(e); e = s; }
    if (l.length > 8 && Math.abs(aire(l)) > 14) boucles.push(l);
  }
  let tol = 0.4, propres;
  do { propres = boucles.map((l) => simplifier(l, tol)).filter((l) => l.length > 2); tol *= 1.6; } while (propres.reduce((n, l) => n + l.length, 0) > 9000 && tol < 6);
  const formes = propres.filter((l) => aire(l) > 0).map((contour) => ({ contour, trous: [], aire: aire(contour) })).sort((m, n) => m.aire - n.aire);
  for (const t of propres.filter((l) => aire(l) < 0)) formes.find((f) => f.aire > -aire(t) && dedans(t[0], f.contour))?.trous.push(t);
  if (!formes.length) throw new Error('Je n’ai pas trouvé de forme dans ce logo.');
  return formes;
}
const aire = (l) => { let s = 0; for (let i = 0, j = l.length - 1; i < l.length; j = i++) s += l[j][0] * l[i][1] - l[i][0] * l[j][1]; return s / 2; };
function dedans([x, y], l) { let r = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if ((l[i][1] > y) !== (l[j][1] > y) && x < (l[j][0] - l[i][0]) * (y - l[i][1]) / (l[j][1] - l[i][1]) + l[i][0]) r = !r; return r; }
/** Douglas-Peucker sur une boucle fermee. */
function simplifier(l, tol) {
  let loin = 0, m = -1; l.forEach((p, i) => { const e = Math.hypot(p[0] - l[0][0], p[1] - l[0][1]); if (e > m) { m = e; loin = i; } });
  const garder = new Uint8Array(l.length + 1); const pts = [...l, l[0]]; garder[0] = garder[loin] = 1;
  const pile = [[0, loin], [loin, l.length]];
  while (pile.length) {
    const [i, j] = pile.pop(); const [ax, ay] = pts[i], [bx, by] = pts[j]; const n = Math.hypot(bx - ax, by - ay) || 1e-9; let pire = tol, k = -1;
    for (let q = i + 1; q < j; q++) { const e = Math.abs((bx - ax) * (ay - pts[q][1]) - (ax - pts[q][0]) * (by - ay)) / n; if (e > pire) { pire = e; k = q; } }
    if (k > 0) { garder[k] = 1; pile.push([i, k], [k, j]); }
  }
  return l.filter((_, i) => garder[i]);
}

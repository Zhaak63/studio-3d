// La sequence de cinema : une camera qui frole le logo, puis recule pour le montrer en entier.
// Tout est calcule a partir de t (0 a 1) et boucle sans raccord visible.
const tau = Math.PI * 2;
const hasard = (n) => { const s = Math.sin(n * 91.7 + 3.1) * 43758.5453; return s - Math.floor(s); };

export const PLANS = [['Gros plan', 0], ['Le long de l’arête', 0.2], ['Dérive', 0.46], ['Recul', 0.68]];
// Une cle : instant, position et cible (en part du logo), distance, roulis. `plein` : distance ou tout le logo tient.
const CLES = [
  { t: 0, p: [-0.62, 0.3], c: [-0.3, 0.05], d: 0.72, r: -0.2 },
  { t: 0.12, p: [-0.12, 0.12], c: [0.06, 0], d: 0.66, r: -0.1 },
  { t: 0.23, p: [0.3, -1.25], c: [0.16, 0.1], d: 0.44, r: 0.24 },
  { t: 0.36, p: [1.15, -0.45], c: [0.3, 0.05], d: 0.56, r: 0.12 },
  { t: 0.5, p: [0.85, 0.95], c: [0.12, 0], d: 1.15, r: -0.07 },
  { t: 0.63, p: [-0.3, 0.45], c: [0, 0], d: 2.1, r: -0.01 },
  { t: 0.76, p: [0, 0], c: [0, 0], plein: 1.02, r: 0 },
  { t: 0.89, p: [0.04, 0.03], c: [0, 0], plein: 0.97, r: 0 },
];
/** Position lissee sur les cles (Catmull-Rom ferme, tangentes tenant compte des durees). */
export function camera(t, lx, ly, plein) {
  const n = CLES.length; let i = n - 1; for (let k = 0; k < n; k++) if (t >= CLES[k].t) i = k;
  const cle = (k) => { const m = ((k % n) + n) % n, c = CLES[m]; return { t: c.t + Math.floor(k / n), v: [c.p[0] * lx, c.p[1] * ly, c.plein ? plein * c.plein : Math.min(c.d, plein), c.c[0] * lx, c.c[1] * ly, c.r] }; };
  const [a, b, c, d] = [cle(i - 1), cle(i), cle(i + 1), cle(i + 2)]; const h = c.t - b.t, u = (t - b.t) / h, u2 = u * u, u3 = u2 * u;
  const v = b.v.map((_, k) => { const m0 = (c.v[k] - a.v[k]) / (c.t - a.t) * h, m1 = (d.v[k] - b.v[k]) / (d.t - b.t) * h; return (2 * u3 - 3 * u2 + 1) * b.v[k] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c.v[k] + (u3 - u2) * m1; });
  return { x: v[0], y: v[1], z: Math.max(0.36, v[2]), cx: v[3], cy: v[4], roulis: v[5] };
}
/** Les fichiers commencent ici, logo entier : Discord montre la premiere image a l'arret. */
export const DEPART_CINEMA = 0.8;
/** Le texte n'apparait que quand le logo est visible en entier. */
export const finale = (t) => { const e = (a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); }; return e(0.66, 0.75) * (1 - e(0.91, 0.97)); };

export const LUEURS = {
  continue: { nom: 'Continue', f: () => 1 }, respire: { nom: 'Respiration', f: (t) => 0.45 + 0.55 * (0.5 - 0.5 * Math.cos(t * 2 * tau)) },
  coeur: { nom: 'Battement', f: (t, d) => { const u = (t * Math.max(1, Math.round(d * 0.8))) % 1, p = (c) => Math.exp(-(((u - c) / 0.07) ** 2)); return 0.35 + 0.75 * p(0.15) + 0.5 * p(0.36); } },
  flash: { nom: 'Flash', f: (t, d) => { const u = (t * Math.max(1, Math.round(d / 2))) % 1; return 0.3 + 1.1 * Math.exp(-u * 7) * (hasard(Math.floor(t * d * 18)) > 0.2 ? 1 : 0.35); } },
  neon: { nom: 'Néon qui grésille', f: (t, d) => { const k = Math.floor(t * d * 14); return hasard(k) > 0.86 ? 0.25 : 0.9 + hasard(k + 50) * 0.15; } },
};
export const VFX = { aucun: 'Aucun', eclairs: 'Éclairs', contour: 'Contour qui court', etincelles: 'Étincelles', tempete: 'Tempête' };

/** Points reguliers sur les contours, dans le repere du logo. */
export function echantillonner(formes, w, h) {
  const m = Math.max(w, h), boucles = []; const vers = ([x, y]) => [(x - w / 2) / m * 2, (h / 2 - y) / m * 2];
  for (const f of formes) for (const l of [f.contour, ...f.trous]) { const p = l.map(vers), o = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], q = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.022)); for (let j = 0; j < q; j++) o.push([a[0] + (b[0] - a[0]) * j / q, a[1] + (b[1] - a[1]) * j / q]); } if (o.length > 12) boucles.push(o); }
  return boucles.sort((a, b) => b.length - a.length).slice(0, 24);
}
/** @param voir (x, y) => [px, py, echelle] ou null si le point est derriere la camera. */
export function effets(ctx, w, h, t, r, boucles, voir) {
  if (!r.vfx || r.vfx === 'aucun' || !boucles.length) return; const c = r.vfxCouleur, force = r.vfxForce / 100, total = boucles.reduce((s, b) => s + b.length, 0);
  const prendre = (x) => { let q = x * total; for (const b of boucles) { if (q < b.length) return b; q -= b.length; } return boucles[0]; };
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = ctx.lineCap = 'round';
  const trait = (pts, e, a) => { for (const [l, al, coul] of [[9, 0.12, c], [4, 0.35, c], [1.5, 0.95, '#ffffff']]) { ctx.strokeStyle = coul; ctx.globalAlpha = Math.min(1, al * a); ctx.lineWidth = Math.max(0.6, l * e); ctx.beginPath(); let pose = false; for (const p of pts) { if (!p) { pose = false; continue; } if (pose) ctx.lineTo(p[0], p[1]); else { ctx.moveTo(p[0], p[1]); pose = true; } } ctx.stroke(); } };
  const u = Math.min(h, w * 0.36) / 480;
  if (r.vfx === 'eclairs' || r.vfx === 'tempete') {
    const N = r.vfx === 'tempete' ? 8 : 4, K = Math.max(2, Math.round(r.duree * 1.7)), img = Math.floor(t * r.duree * 20);
    for (let i = 0; i < N; i++) { const pos = t * K + i / N, j = Math.floor(pos) % K, q = pos % 1, g = i * 37 + j * 11; if (hasard(g) > 0.35 + force * 0.6 || q > 0.62) continue; const b = prendre(hasard(g + 1)), long = Math.round(b.length * (0.1 + hasard(g + 2) * 0.22)), deb = Math.floor(hasard(g + 3) * b.length + q * long * 1.4); const pts = [];
      for (let k = 0; k <= long; k += 2) { const p = b[(deb + k) % b.length], bord = Math.sin(k / long * Math.PI), z = 0.05 * bord * (0.5 + force); pts.push(voir(p[0] + (hasard(img * 7 + k + g) - 0.5) * z, p[1] + (hasard(img * 13 + k * 3 + g) - 0.5) * z)); }
      const a = (1 - q / 0.62) ** 0.5 * (0.6 + 0.6 * hasard(img + g)); trait(pts, u * 1.15, a);
      if (r.vfx === 'tempete' || hasard(g + 9) > 0.5) { const o = pts[Math.floor(pts.length / 2)]; if (o) { const br = [o]; let x = o[0], y = o[1]; const dir = hasard(g + 4) * tau; for (let k = 0; k < 7; k++) { x += (Math.cos(dir) + (hasard(img + k * 5 + g) - 0.5) * 1.9) * 15 * u * (1 + force); y += (Math.sin(dir) + (hasard(img * 3 + k * 9 + g) - 0.5) * 1.9) * 15 * u * (1 + force); br.push([x, y]); } trait(br, u * 0.7, a * 0.8); } } }
  }
  if (r.vfx === 'contour') for (const b of boucles) { const long = Math.round(b.length * 0.3), tete = Math.floor(t * 3 * b.length); for (let s = 0; s < 6; s++) { const pts = []; for (let k = Math.floor(s * long / 6); k <= (s + 1) * long / 6; k++) { const p = b[(((tete - k) % b.length) + b.length) % b.length]; pts.push(voir(p[0], p[1])); } trait(pts, u * (1.2 - s * 0.13), (1 - s / 6) ** 1.6 * (0.4 + force)); } }
  if (r.vfx === 'etincelles' || r.vfx === 'tempete') { const n = Math.round(40 + force * 160), K = Math.max(2, Math.round(r.duree * 0.8)); ctx.fillStyle = c; for (let i = 0; i < n; i++) { const pos = t * K + hasard(i), q = pos % 1, j = Math.floor(pos) % K, g = i * 17 + j * 101, b = prendre(hasard(g)), p = b[Math.floor(hasard(g + 1) * b.length)], o = voir(p[0], p[1]); if (!o) continue; const an = hasard(g + 2) * tau, v = (18 + hasard(g + 3) * 60) * u, x = o[0] + Math.cos(an) * v * q, y = o[1] + Math.sin(an) * v * q + 70 * u * q * q - 24 * u * q; ctx.globalAlpha = (1 - q) ** 1.5; ctx.beginPath(); ctx.arc(x, y, (0.7 + hasard(g + 4) * 1.7) * u * 1.3, 0, tau); ctx.fill(); } }
  ctx.restore();
}

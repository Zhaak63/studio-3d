// La scene 3D : logo extrude, matieres, lumieres, animations et composition 2D.
import * as T from '../vendor/three.js';
import { camera as cinema, LUEURS, echantillonner, effets } from './cinema.js?v=1798111315';
import { CAMERAS, echelle } from './banniere.js?v=1798111315';
import { tracer, etalerCouleurs, carteRelief, toile } from './contour.js?v=1798111315';

export const MATIERES = {
  origine: { nom: 'Couleurs d’origine' },
  chrome: { nom: 'Chrome', couleur: '#e9e9f2', metalness: 1, roughness: 0.07 },
  violet: { nom: 'Chrome Zhaak', couleur: '#8a4dff', metalness: 1, roughness: 0.14 },
  or: { nom: 'Or', couleur: '#ffc25a', metalness: 1, roughness: 0.16 },
  rose: { nom: 'Or rose', couleur: '#f2a08c', metalness: 1, roughness: 0.18 },
  rubis: { nom: 'Rubis', couleur: '#e3143c', metalness: 1, roughness: 0.13 },
  bleu: { nom: 'Saphir', couleur: '#2464ff', metalness: 1, roughness: 0.13 },
  jade: { nom: 'Jade', couleur: '#19c98a', metalness: 1, roughness: 0.15 },
  aqua: { nom: 'Aqua', couleur: '#35d8f2', metalness: 1, roughness: 0.13 },
  cuivre: { nom: 'Cuivre', couleur: '#d9773f', metalness: 1, roughness: 0.18 },
  noir: { nom: 'Métal noir', couleur: '#26232e', metalness: 1, roughness: 0.22 },
  holo: { nom: 'Holographique', couleur: '#d9ccff', metalness: 1, roughness: 0.12, iridescence: 1, iridescenceIOR: 1.9, film: [180, 620] },
  plastique: { nom: 'Plastique', couleur: '#6d28f0', metalness: 0, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05 },
  mat: { nom: 'Mat', couleur: '#f1f1f1', metalness: 0, roughness: 0.85 },
  neon: { nom: 'Néon', couleur: '#a259ff', metalness: 0, roughness: 0.5, lueur: 0.95 },
};

const tau = Math.PI * 2;
const doux = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - ((-2 * x + 2) ** 3) / 2);
const rebond = (x) => { const c = 1.4; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const borne = (x) => Math.min(1, Math.max(0, x));
/** t va de 0 a 1 sur la duree, f est l'intensite (1 = normal). Toutes bouclent sauf `entree`.
 *  pose : un instant ou le logo est bien visible, quand le debut est vide. */
export const ANIMATIONS = {
  balance: { nom: 'Balancement', f: (t, f) => ({ ry: Math.sin(t * tau) * 0.55 * f, rx: Math.sin(t * tau * 2) * 0.06 * f }) },
  tour: { nom: 'Tour complet', f: (t) => ({ ry: t * tau }) },
  piece: { nom: 'Pièce', f: (t, f) => ({ ry: doux(borne(t / 0.6)) * tau, rx: Math.sin(t * tau) * 0.08 * f }) },
  salto: { nom: 'Salto', f: (t, f) => ({ rx: doux(borne(t / 0.6)) * tau, y: Math.sin(borne(t / 0.6) * Math.PI) * 0.16 * f }) },
  orbite: { nom: 'Orbite', f: (t, f) => ({ ry: Math.cos(t * tau) * 0.42 * f, rx: Math.sin(t * tau) * 0.32 * f }) },
  flotte: { nom: 'Flottement', f: (t, f) => ({ y: Math.sin(t * tau) * 0.09 * f, rz: Math.sin(t * tau) * 0.035 * f, ry: Math.sin(t * tau + 1) * 0.2 * f }) },
  pulse: { nom: 'Pulsation', f: (t, f) => ({ s: 1 + (Math.exp(-(((t % 0.5) / 0.09 - 1) ** 2)) * 0.12) * f, ry: Math.sin(t * tau) * 0.18 * f }) },
  boucle: { nom: 'Apparition', pose: 0.3, f: (t, f) => { const e = borne(t / 0.3), s = borne((1 - t) / 0.18); return { s: Math.max(0.0001, rebond(e) * doux(s)), ry: (1 - doux(e)) * -Math.PI * f + (1 - doux(s)) * Math.PI * 0.6 * f + Math.sin(borne((t - 0.3) / 0.52) * tau) * 0.14 * f }; } },
  entree: { nom: 'Entrée (une fois)', unique: true, pose: 0.9, f: (t, f) => { const e = borne(t / 0.55); return { s: Math.max(0.0001, rebond(e)), ry: (1 - doux(e)) * -tau * Math.round(Math.max(1, f)) }; } },
  fixe: { nom: 'Immobile', f: () => ({}) },
};

export const LUMIERES = {
  zhaak: { nom: 'Zhaak', panneaux: ['#ffffff', '#8f5bff', '#5b1fd6'], ambiance: '#2c1a4d' },
  studio: { nom: 'Studio', panneaux: ['#ffffff', '#ffffff', '#cfd6e6'], ambiance: '#3a3c44' },
  chaud: { nom: 'Coucher de soleil', panneaux: ['#fff0d8', '#ff8a4a', '#d2347a'], ambiance: '#2a1218' },
  glace: { nom: 'Glace', panneaux: ['#ffffff', '#6fd0ff', '#2f63ff'], ambiance: '#0b1830' },
};

export class Scene {
  constructor() {
    this.rendu = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    this.rendu.setClearColor(0, 0); this.rendu.toneMapping = T.NeutralToneMapping;
    this.scene = new T.Scene(); this.camera = new T.PerspectiveCamera(28, 1, 0.1, 50);
    this.pivot = new T.Group(); this.scene.add(this.pivot);
    this.cle = new T.DirectionalLight('#fff', 1.6); this.cle.position.set(-2, 3, 4); this.scene.add(this.cle);
    this.pmrem = new T.PMREMGenerator(this.rendu); this.env = {};
    this.face = new T.MeshPhysicalMaterial(); this.cote = new T.MeshPhysicalMaterial();
    this.mesh = new T.Mesh(new T.BufferGeometry(), [this.face, this.cote]); this.pivot.add(this.mesh);
  }

  /** Nouveau logo (canvas prepare). Les contours ne changent plus ensuite. */
  poserLogo(source) {
    const formes = tracer(source); // leve une erreur avant de toucher a l'ancien logo
    this.formes = formes; this.w = source.width; this.h = source.height; this.vignette = source;
    this.texture?.dispose(); this.relief?.dispose();
    this.texture = new T.CanvasTexture(etalerCouleurs(source)); this.texture.colorSpace = T.SRGBColorSpace; this.texture.anisotropy = 8;
    this.relief = new T.CanvasTexture(carteRelief(source)); this.relief.anisotropy = 4;
    this.geoCle = null; this.boucles = echantillonner(formes, this.w, this.h);
  }

  geometrie(r) {
    const cle = `${r.epaisseur}|${r.biseau}`; if (this.geoCle === cle) return; this.geoCle = cle;
    const m = Math.max(this.w, this.h); const vers = ([x, y]) => new T.Vector2((x - this.w / 2) / m * 2, (this.h / 2 - y) / m * 2);
    const shapes = this.formes.map((f) => { const s = new T.Shape(f.contour.map(vers)); s.holes = f.trous.map((t) => new T.Path(t.map(vers))); return s; });
    const b = r.biseau / 100 * 0.05; const p = Math.max(0.01, r.epaisseur / 100 * 0.9);
    let g = new T.ExtrudeGeometry(shapes, { depth: p, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: 0, bevelSegments: 4, curveSegments: 1, steps: 1 });
    g.translate(0, 0, -p / 2);
    const groupes = g.groups.slice(); const brut = g; g = T.toCreasedNormals(g, 0.7); g.clearGroups(); groupes.forEach((x) => g.addGroup(x.start, x.count, x.materialIndex));
    const pos = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
    for (const x of groupes) if (x.materialIndex === 0) for (let i = x.start; i < x.start + x.count; i++) n.setXYZ(i, 0, 0, pos.getZ(i) > 0 ? 1 : -1);
    for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) / 2 * m + this.w / 2) / this.w, 1 - (this.h / 2 - pos.getY(i) / 2 * m) / this.h);
    if (brut !== g) brut.dispose();
    this.mesh.geometry.dispose(); this.mesh.geometry = g;
  }

  environnement(nom) {
    if (!this.env[nom]) {
      const l = LUMIERES[nom]; const s = new T.Scene(); s.background = new T.Color(l.ambiance);
      const panneau = (couleur, force, w, h, x, y, z) => { const p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(couleur).multiplyScalar(force), side: T.DoubleSide })); p.position.set(x, y, z); p.lookAt(0, 0, 0); s.add(p); };
      const [a, c, d] = l.panneaux;
      panneau(a, 9, 7, 2.2, 0, 6, 3); panneau(a, 5, 1.4, 7, -6, 1, 4); panneau(c, 5, 2.6, 8, 7, 0, 1); panneau(d, 4, 9, 2, 0, -6, 2);
      panneau(a, 3.2, 1, 6, 2.6, 1, 8); panneau(c, 2.4, 5, 3, -4, -2, 7); panneau(a, 1.5, 11, 6, 0, 3, 11); panneau(a, 1.05, 9, 7, -9, 2.5, 7); panneau(a, 0.9, 9, 7, 9, 2.5, 7); panneau(c, 1.2, 26, 3.4, 0, -4.2, 10); panneau(a, 5, 6, 2, 0, 5, -6); panneau(c, 4, 3, 6, -6, 0, -5);
      this.env[nom] = this.pmrem.fromScene(s, 0.025).texture;
    }
    return this.env[nom];
  }

  matieres(r, eclat = 1) {
    const m = MATIERES[r.matiere]; const origine = r.matiere === 'origine'; const couleur = new T.Color(origine ? '#ffffff' : r.couleur);
    this.scene.environment = this.environnement(r.lumiere); this.scene.environmentIntensity = r.eclairage / 100; this.cle.intensity = 1.5 * r.eclairage / 100;
    for (const [mat, cote] of [[this.face, false], [this.cote, true]]) {
      const v = { metalness: origine ? 0 : m.metalness, roughness: origine ? 0.42 : m.roughness, clearcoat: origine ? 0.55 : m.clearcoat ?? 0, clearcoatRoughness: m.clearcoatRoughness ?? 0.12, iridescence: m.iridescence ?? 0, iridescenceIOR: m.iridescenceIOR ?? 1.3, iridescenceThicknessMinimum: m.film?.[0] ?? 100, iridescenceThicknessMaximum: m.film?.[1] ?? 400 };
      const change = !!mat.map !== (origine && !(cote && r.coteLibre)) || !!mat.normalMap !== (!cote && r.relief > 0) || !!mat.clearcoat !== !!v.clearcoat || !!mat.iridescence !== !!v.iridescence;
      Object.assign(mat, v);
      const libre = cote && r.coteLibre; mat.map = origine && !libre ? this.texture : null;
      mat.color.copy(libre ? new T.Color(r.coteCouleur) : couleur); if (cote && !libre) mat.color.multiplyScalar(origine || m.metalness < 1 ? 0.62 : 0.85);
      const lueur = origine ? 0.38 : m.lueur ?? 0; mat.emissiveMap = lueur && mat.map ? mat.map : null; mat.emissive.copy(mat.color).multiplyScalar(libre ? 0 : lueur);
      if (origine && !libre) mat.color.multiplyScalar(0.72);
      if (cote && r.arete > 0) { const k = r.arete / 100; mat.color.lerp(new T.Color(r.haloCouleur), k * 0.8); mat.emissiveMap = null; mat.emissive.set(r.haloCouleur).multiplyScalar(k * eclat * 1.15); }
      mat.normalMap = !cote && r.relief > 0 ? this.relief : null; mat.normalScale.setScalar(r.relief / 100 * 1.6);
      if (change || !mat.pret) { mat.needsUpdate = true; mat.pret = true; }
    }
  }

  effets(ctx, w, h, t, r) {
    const z = Math.max(0.01, r.epaisseur / 100 * 0.9) / 2 + r.biseau / 100 * 0.05, v = new T.Vector4(), m = new T.Matrix4().multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse).multiply(this.mesh.matrixWorld);
    effets(ctx, w, h, t, r, this.boucles, (x, y) => { v.set(x, y, z, 1).applyMatrix4(m); return v.w < 0.04 ? null : [(v.x / v.w + 1) / 2 * w, (1 - v.y / v.w) / 2 * h]; });
  }

  /** Dessine l'instant t (0 a 1) dans un contexte 2D de w x h. */
  dessiner(ctx, w, h, t, r, fond, devant) {
    if (!this.formes) return;
    const eclat = r.lueur ? LUEURS[r.lueur].f(t, r.duree) : 1; this.geometrie(r); this.matieres(r, eclat);
    const taille = this.rendu.getSize(new T.Vector2()); if (taille.x !== w || taille.y !== h) this.rendu.setSize(w, h, false);
    this.camera.aspect = w / h; const demi = Math.tan(this.camera.fov * Math.PI / 360); const e = r.taille / 100 * (r.camera ? echelle(w, h) : 1);
    // Le logo tient dans le cadre : on recule selon le cote le plus serre.
    const lx = this.w / Math.max(this.w, this.h), ly = this.h / Math.max(this.w, this.h);
    const plein = Math.max(ly / demi, lx / (demi * this.camera.aspect)) / 0.7 / e + 0.3; const cine = r.camera === 'cinema' ? cinema(t, lx, ly, plein) : null; const pres = cine ? Math.min(1, cine.z / plein) : 1;
    this.camera.up.set(cine ? Math.sin(cine.roulis) : 0, cine ? Math.cos(cine.roulis) : 1, 0); this.camera.position.set(cine?.x ?? 0, cine?.y ?? 0, cine?.z ?? plein); this.camera.lookAt(cine?.cx ?? 0, cine?.cy ?? 0, 0); this.camera.near = 0.03;
    const cam = cine ? { z: 0, x: (cine.x - cine.cx) * 0.9, y: -(cine.y - cine.cy) * 0.6 } : (CAMERAS[r.camera] ?? CAMERAS.aucune).f(t), cf = cine ? 1 : r.camera && r.camera !== 'aucune' ? r.camForce / 100 : 0, decale = cine ? 0 : cf;
    // Decalage d'objectif : le logo se deplace dans le cadre sans se deformer.
    this.camera.setViewOffset(w, h, -(r.posX / 200 * pres ** 2 - cam.x * decale * 0.03) * w, -(r.posY / 200 * pres ** 2 - cam.y * decale * 0.05) * h, w, h); this.camera.updateProjectionMatrix();
    const a = ANIMATIONS[r.animation].f(r.sens < 0 && !ANIMATIONS[r.animation].unique ? 1 - t : t, r.intensite / 100);
    this.pivot.rotation.set((a.rx ?? 0) + r.angleX * Math.PI / 180, (a.ry ?? 0) + r.angleY * Math.PI / 180, a.rz ?? 0, 'XYZ');
    this.pivot.position.set(0, a.y ?? 0, 0); this.pivot.scale.setScalar((a.s ?? 1) * (1 + cam.z * cf * 0.16)); const montrer = r.logoVisible !== false;
    if (montrer) this.scene.environmentRotation.set(0, r.lumiereTourne ? t * Math.PI * 2 : 0, 0); this.rendu.render(this.scene, this.camera);

    const gl = this.rendu.domElement; ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.clearRect(0, 0, w, h);
    ctx.save(); if (cf) { const k = 1 + cf * (0.07 + cam.z * 0.09); ctx.translate(w / 2 - cam.x * cf * 0.03 * w, h / 2 - cam.y * cf * 0.03 * h); ctx.scale(k, k); ctx.translate(-w / 2, -h / 2); }
    fond?.(ctx, w, h, t); ctx.restore();
    if (montrer && r.ombre > 0) { ctx.globalAlpha = r.ombre / 100 * 0.8 * pres; ctx.drawImage(teinter(flouter(gl, w, h, 0.022), '#000'), 0, h * 0.035, w, h); }
    if (montrer && r.halo > 0) {
      const c = r.haloCouleur; ctx.globalCompositeOperation = r.fond === 'aucun' ? 'source-over' : 'screen';
      const fh = eclat * (0.25 + 0.75 * pres); ctx.globalAlpha = Math.min(1, r.halo / 60 * fh); ctx.drawImage(teinter(flouter(gl, w, h, 0.075), c), 0, 0, w, h);
      ctx.globalAlpha = Math.min(1, r.halo / 130 * fh); ctx.drawImage(teinter(flouter(gl, w, h, 0.025), c), 0, 0, w, h);
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; if (montrer) { ctx.drawImage(gl, 0, 0, w, h); if (r.vfx && r.vfx !== 'aucun') this.effets(ctx, w, h, t, r); } const zones = devant?.(ctx, w, h, t); ctx.restore(); return zones;
  }
}

/** Flou leger et identique partout : on reduit, on lisse, on agrandit. */
const reserve = {};
export function flouter(source, w, h, force) {
  const k = Math.min(1, 1.6 / (force * Math.max(w, h))); const pw = Math.max(4, Math.round(w * k)), ph = Math.max(4, Math.round(h * k));
  const prise = (n, a, c) => { const x = (reserve[n + force] ??= toile(a, c)); if (x.width !== a || x.height !== c) { x.width = a; x.height = c; } else x.getContext('2d').clearRect(0, 0, a, c); return x; };
  let de = source, dw = w, dh = h, i = 0;
  while (dw / 2 > pw) { dw = Math.round(dw / 2); dh = Math.max(1, Math.round(dh / 2)); const n = prise('r' + i++, dw, dh); n.getContext('2d').drawImage(de, 0, 0, dw, dh); de = n; }
  let a = prise('a', pw, ph); a.getContext('2d').drawImage(de, 0, 0, pw, ph); let c = prise('b', pw, ph);
  for (const s of [1, 2, 1]) { const x = c.getContext('2d'); x.clearRect(0, 0, pw, ph); x.globalCompositeOperation = 'lighter'; for (const [dx, p] of [[-s, 0.25], [0, 0.5], [s, 0.25]]) for (const [dy, q] of [[-s, 0.25], [0, 0.5], [s, 0.25]]) { x.globalAlpha = p * q; x.drawImage(a, dx, dy); } x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; [a, c] = [c, a]; }
  return a;
}
function teinter(c, couleur) { const x = c.getContext('2d'); x.globalCompositeOperation = 'source-in'; x.fillStyle = couleur; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'source-over'; return c; }

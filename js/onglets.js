/**
 * LES ONGLETS PRINCIPAUX. Logo et Banniere sont dans app.js ; les outils
 * Discord sont charges a la premiere visite. Ce fichier ne depend pas de la
 * 3D : les outils marchent meme si WebGL est coupe.
 */
const OUTILS = {
  icone: ['Icône', ' de rôle', 'Une forme, un symbole parmi 1 500, et ton icône est prête pour Discord.'],
  message: ['Créateur', ' de messages', 'Compose un message ou un embed, regarde le résultat, puis copie le code ou envoie-le par webhook.'],
  couleur: ['Texte', ' coloré', 'Choisis tes couleurs, copie le bloc et colle-le dans Discord.'],
  polices: ['Poli', 'ces', 'La mise en forme de Discord, et 21 polices pour tes pseudos et tes messages.'],
  dates: ['Da', 'tes', 'Chacun voit la date dans sa langue et à son heure.'],
  invitation: ['Invitation', ' de bot', 'Coche les permissions, copie le lien.'],
  mentions: ['Mentions', ' légales', 'Qui fait ce site, ce qu’il fait de tes données, et ce que tu peux faire de tes créations.'],
  images: ['Images', ' d’un serveur', 'Récupère emojis, stickers, icônes de rôles et bannière, un par un ou en ZIP.'],
};
const $ = (s) => document.querySelector(s);
let module = null;
async function montrer() {
  const nom = location.hash.slice(1).split('?')[0] || 'accueil', accueil = nom === 'accueil', o = OUTILS[nom], cible = o || accueil ? nom : nom === 'banniere' ? 'banniere' : 'logo';
  document.body.classList.toggle('outil', Boolean(o || accueil)); $('main').hidden = Boolean(o || accueil); $('#outils').hidden = !(o || accueil); $('#accueil').hidden = !accueil; $('#outils .titre').hidden = accueil;
  const film = $('#accueil video'); if (accueil && !matchMedia('(prefers-reduced-motion:reduce)').matches) film.play().catch(() => {}); else film.pause();
  for (const a of document.querySelectorAll('#modes a')) {
    if (a.hash !== `#${cible}`) { a.removeAttribute('aria-current'); continue; }
    a.setAttribute('aria-current', 'page'); const m = $('#modes'); m.scrollLeft = a.offsetLeft - (m.clientWidth - a.offsetWidth) / 2;
  }
  if (accueil) { document.title = 'Zhaak Kit · outils gratuits pour Discord'; $('#outils-corps').hidden = $('#legal').hidden = true; $('#outils').scrollTop = 0; return; }
  document.title = o ? `${o[0]}${o[1]} · Zhaak Kit` : `${nom === 'banniere' ? 'Bannière' : 'Logo 3D'} · Zhaak Kit`;
  if (!o) return;
  $('#outils-nom').innerHTML = `<b>${o[0]}</b><i>${o[1]}</i>`; $('#outils-aide').textContent = o[2]; $('#outils').scrollTop = 0;
  const legal = nom === 'mentions'; $('#legal').hidden = !legal; $('#outils-corps').hidden = legal; if (legal) { if (location.hash.endsWith('?donnees')) $('#donnees').scrollIntoView(); return; }
  try { module ??= import('./outils.js?v=1798111315'); (await module).ouvrir(nom); } catch (e) { module = null; $('#outils-corps').textContent = 'Cet outil n’a pas pu se charger. Recharge la page.'; console.error(e); }
}
for (const x of document.querySelectorAll('#an, .an')) x.textContent = new Date().getFullYear();
// Accueil : un logo choisi ou depose ouvre directement le studio (app.js s'occupe de l'importer).
const surAccueil = () => !$('#accueil').hidden, studio = () => { if (surAccueil()) location.hash = '#logo'; };
$('#mon-logo').onclick = () => $('#fichierLogo').click();
$('#fichierLogo').addEventListener('change', studio); addEventListener('drop', (e) => { if (e.dataTransfer.files.length) studio(); }); addEventListener('paste', (e) => { if (e.clipboardData.files.length) studio(); });
{ // Vendredi prochain, 21 h a Paris : la meme date, lue depuis trois endroits.
  const d = new Date(); d.setUTCDate(d.getUTCDate() + ((5 - d.getUTCDay() + 7) % 7 || 7)); d.setUTCHours(20, 0, 0, 0);
  d.setUTCHours(20 + 21 - Number(new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Europe/Paris' }).formatToParts(d).find((p) => p.type === 'hour').value));
  for (const e of document.querySelectorAll('[data-tz]')) e.textContent = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', hour: '2-digit', minute: '2-digit', timeZone: e.dataset.tz }).format(d);
}
addEventListener('hashchange', montrer); montrer();

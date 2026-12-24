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
  const nom = location.hash.slice(1).split('?')[0], o = OUTILS[nom], cible = o ? nom : nom === 'banniere' ? 'banniere' : 'logo';
  document.body.classList.toggle('outil', Boolean(o)); $('main').hidden = Boolean(o); $('#outils').hidden = !o;
  for (const a of document.querySelectorAll('#modes a')) {
    if (a.hash !== `#${cible}`) { a.removeAttribute('aria-current'); continue; }
    a.setAttribute('aria-current', 'page'); const m = $('#modes'); m.scrollLeft = a.offsetLeft - (m.clientWidth - a.offsetWidth) / 2;
  }
  document.title = o ? `${o[0]}${o[1]} · Zhaak Kit` : `${nom === 'banniere' ? 'Bannière' : 'Logo 3D'} · Zhaak Kit`;
  if (!o) return;
  $('#outils-nom').innerHTML = `<b>${o[0]}</b><i>${o[1]}</i>`; $('#outils-aide').textContent = o[2]; $('#outils').scrollTop = 0;
  const legal = nom === 'mentions'; $('#mentions').hidden = !legal; $('#outils-corps').hidden = legal; if (legal) { if (location.hash.endsWith('?donnees')) $('#donnees').scrollIntoView(); return; }
  try { module ??= import('./outils.js?v=1798110440'); (await module).ouvrir(nom); } catch (e) { module = null; $('#outils-corps').textContent = 'Cet outil n’a pas pu se charger. Recharge la page.'; console.error(e); }
}
for (const x of document.querySelectorAll('#an, .an')) x.textContent = new Date().getFullYear();
addEventListener('hashchange', montrer); montrer();

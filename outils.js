/* Le cadre de sélection.
   Il se construit autour du titre qui entre à l'écran, comme quand on tire un rectangle
   de sélection sur un calque : le cadre part d'un point, s'ouvre jusqu'au coin opposé,
   puis ses poignées apparaissent. Un seul titre est sélectionné à la fois.
   Chaque titre porte son propre cadre : rien n'est mesuré ni recalculé pendant le défilement. */

(() => {
  const racine = document.documentElement;
  const POIGNEES = '<b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b>';
  const FLECHE = '<svg class="fleche" viewBox="0 0 22 22"><path d="M3 2l15 7.500-6.300 1.900L9.200 18z" fill="#fff" stroke="#04103f" stroke-width="1.200" stroke-linejoin="round"/></svg>';

  const cibles = [];

  // Le nom garde sa boîte ; les titres sont entourés au plus près de leur texte.
  const nom = document.querySelector('.selection');
  if (nom) cibles.push(nom);
  document.querySelectorAll('.bloc-tete h2, .projet h3, .mail a').forEach((titre) => {
    const sel = document.createElement('span');
    sel.className = 'sel';
    sel.append(...titre.childNodes);
    titre.append(sel);
    cibles.push(sel);
  });
  if (!cibles.length) return;

  cibles.forEach((cible) => {
    const cadre = document.createElement('span');
    cadre.className = 'cadre';
    cadre.setAttribute('aria-hidden', 'true');
    cadre.innerHTML = POIGNEES + FLECHE;
    cible.append(cadre);
  });
  racine.classList.add('js-cadre');

  let choisie = null;
  let attente = false;
  function suivre() {
    attente = false;
    // Un titre est sélectionné dès qu'il est bien entré à l'écran, pas quand on l'a déjà dépassé.
    const seuil = innerHeight * 0.8;
    // En bas de page on ne peut plus défiler : le dernier titre visible prend la sélection.
    const auBout = scrollY + innerHeight >= racine.scrollHeight - 4;
    // Deux titres proches (« Projets » puis le premier projet) : le premier garde la sélection
    // tant qu'il est dans la moitié basse de l'écran, pour qu'on ait le temps de la voir.
    const garde = innerHeight * 0.35;
    let cible = cibles[0];
    let tenu = false;
    for (const c of cibles) {
      const haut = c.getBoundingClientRect().top;
      if (auBout && haut < innerHeight) { cible = c; continue; }
      if (haut > seuil || tenu) continue;
      cible = c;
      if (haut >= garde) tenu = true;
    }
    if (cible === choisie) return;
    choisie?.classList.remove('choisi');
    cible.classList.add('choisi');
    choisie = cible;
  }
  const demander = () => { if (!attente) { attente = true; requestAnimationFrame(suivre); } };

  // Le premier cadre attend que la police du nom soit là, pour s'ouvrir à la bonne taille.
  (document.fonts?.ready ?? Promise.resolve()).then(() => {
    suivre();
    addEventListener('scroll', demander, { passive: true });
    addEventListener('resize', demander);
    // Une image ou une vidéo qui se charge décale les titres sans défilement : on recalcule aussi.
    if ('ResizeObserver' in window) new ResizeObserver(demander).observe(document.body);
  });
})();

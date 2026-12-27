/* Portfolio Rayhen Touila
   Pour ajouter ou réordonner une vidéo : modifier la liste CLIPS ci-dessous.
   Vidéo Vimeo  : id = identifiant Vimeo, h = identifiant de la miniature Vimeo.
   Vidéo YouTube : yt = identifiant YouTube (la partie après « v= » dans l'adresse).
                   debut = seconde où commencer la lecture (pour pointer un passage).
   Fichier du site : src = chemin du .mp4 dans assets/ ; son affiche porte le même nom en .jpg.
   Pour tous : n = nom affiché, d = durée en secondes, v = true pour une vidéo verticale.
   En option : t = ce que j'y ai fait, en deux ou trois phrases (affiché sous les vignettes quand on choisit le clip ;
                   pas de t sur Magic Pass, Canva et le Tribunal : la fiche de droite dit déjà tout),
               c = les compétences mises en jeu, en liste courte (ligne « Sur ce clip » de la fiche),
               vues = le nombre de vues, écrit tel qu'il doit s'afficher (« 120 000 vues »). */

// Compétences communes aux vidéos par station de Magic Pass.
const STATION = {
  c: ['Déclinaisons', 'Étalonnage', 'Exports en série'],
};

const CLIPS = {
  canva: [
    { id: 1178455869, n: 'Film complet', d: 58, h: '2140047774-3296152abda71de480366d7c6197d181749000bf68cee6ed4f092e14cb589466',
      c: ['Keying', 'Tracking', 'Motion design', 'Sound design'] },
    { id: 1178456298, n: 'Le zoom dans l\'œil', d: 3, h: '2140045980-0380734c339d43f47df574beee5e58edd87f0931633f3a3e769d024a150e2fe1',
      c: ['Compositing', 'Transition', 'After Effects'] },
    { id: 1178456387, n: 'Les designs autour de lui', d: 7, h: '2140046132-4357afa29caa63c1345ae973c1aef2c009bac75da2c0f922d84c18dfae8c4e0e',
      c: ['Motion design', 'Interface animée', 'Tracking'] },
    { id: 1178456535, n: 'Dans l\'éditeur Canva', d: 6, h: '2140046264-d2f6b7b74656b5243b7f5205dfe96d77e657b8609b8a720f1eaebfab7afde521',
      c: ['Interface reconstituée', 'Détourage', 'Transition'] },
    { id: 1178457230, n: 'Le plan final', d: 9, h: '2140047176-f55faaea222c31296f460e07cba0d9607ceb493e942f8944d73e0008daeb731c',
      c: ['Incrustation d\'écran', 'Tracking', 'Titrage'] },
  ],
  magic: [
    { id: 1177658786, n: 'Highlight', d: 100, h: '2139043105-0273926440f543ed6bbb0a7332a39f9555d7415c903061b0a0499789f499df5c',
      c: ['Montage', 'Étalonnage', 'Sound design'] },
    { id: 1177964736, n: 'Praz de Lys', d: 34, h: '2139426606-0377c2674cc8a9b2b12e14707046114ea9542d868124257daa0dd13dbbaea7d7', ...STATION },
    { id: 1177964934, n: 'Jura sur Léman', d: 36, h: '2139426831-bd06970b92c0ba40672cff8dcceb93f2b073c62022d1d48f5f51f13b3eb9b84f', ...STATION },
    { id: 1177965204, n: 'Mont Jura', d: 42, h: '2139427176-357be13e15359f530b5b288aac7cd3346a03e6a32f2a0ecae570831549a072a0', ...STATION },
    { id: 1177965371, n: 'Massif des Brasses', d: 35, h: '2139427336-a2c0fe8046d7f8fb59d26f122df4816d8da4e7ca1498b38fc9da6e638d20d3c2', ...STATION },
    { id: 1177972123, n: 'Bernex', d: 37, h: '2139435072-5e17bd77c7de4ae19ee59035d5ffa69cde0baee007db37ae5d3367918ee736ac', ...STATION },
  ],
  tribunal: [
    { id: 1178154864, n: 'Épisode complet', d: 1351, vues: '2,5 k vues sur YouTube', h: '2139722948-f33f93432fa6707fe7d3c603624fbdf0a3ee8c73747ecb58b79a79561e8c3867',
      c: ['Multicam', 'Dérush', 'Motion design', 'Sound design'] },
    { id: 1178191918, n: 'Jingle « Mentir, trahir »', d: 8, h: '2139725928-b44586220116c6145f0acf4f47b505276349a0dae084546bda9183fbd6b033f7',
      c: ['Motion design', 'Jingle', 'After Effects'] },
    { id: 1178192188, n: 'Volet et lancer de dé', d: 11, h: '2139726240-e82ee9b0410ac61cd5eb0096daf4125ec861784bd1cad4dfda1bb02349a56219',
      c: ['Multicam', 'Transition', 'Motion design'] },
    { id: 1178193896, n: 'Le « tunnel »', d: 8, h: '2139728218-8fbc766abb17b112073909a52faa87fd33c8bb4c31480d370ef97ecdd721fad7',
      c: ['Effet de style', 'Titrage', 'Rythme'] },
    { id: 1178193937, n: 'Champ-contrechamp', d: 10, h: '2139728255-b5528b90a2ca97f444897f28592804cfe78b485ef4d242aff3cab8d988c425f3',
      c: ['Multicam', 'Rythme', 'Sous-titres'] },
    { id: 1178193983, n: 'Le décompte des points', d: 15, h: '2139731878-4c901fa5108cd4bdbfb7bedcbf9c11e995635b39d9453dd21f76d1875387e994',
      c: ['Motion design', 'Incrustation', 'Multicam'] },
  ],
  booshi: [
    // Formats longs YouTube, puis formats courts.
    { yt: '_CuWwg2SIM8', n: 'Pourquoi tu joues mal Jinx ?', d: 2327, vues: '6,2 k vues',
      t: 'Un guide de 38 minutes : Booshi y apprend à jouer le champion. J\'ai monté la vidéo, créé les cartons de titre et les transitions animées, puis fait le sound design.',
      c: ['Montage long', 'Habillage', 'Sound design'] },
    { yt: 'OvrNSM80pK0', n: 'Et si Corki était le meilleur ADC ?', d: 2553, vues: '2,1 k vues',
      t: 'Un condensé de game : Booshi joue Corki et commente ses choix. J\'ai monté la partie, créé les cartons de titre et les transitions animées.',
      c: ['Condensé de game', 'Habillage'] },
    { yt: 'UyCxGae4fC4', n: 'Les champions inarrêtables de la botlane', d: 2229, vues: '5,8 k vues',
      t: 'Un condensé de game, là aussi : montage et analyse des extraits de parties, avec des cartons de titre animés pour passer d\'un chapitre à l\'autre.',
      c: ['Condensé de game', 'Chapitrage', 'Habillage'] },
    { yt: 'qSKLKcxsAVo', n: 'La fin du règne de Faker ?', d: 1599, vues: '3,7 k vues',
      t: 'Une vidéo d\'analyse de 26 minutes. Montage, habillage et sound design, sur le même principe que les guides.',
      c: ['Montage long', 'Habillage', 'Sound design'] },
    { yt: '2p28nYF5u2Y', n: 'Short, 110K damage Ezreal', d: 146, v: true, vues: 'env. 200 k vues cumulées',
      t: 'Une partie entière condensée en deux minutes et demie pour les réseaux : les actions qui comptent et les réactions de Booshi, recadrées en vertical.',
      c: ['Condensé de partie', 'Format vertical', 'Rythme'] },
    { src: 'assets/booshi/short-kaisa.mp4', n: 'Short, Kai\'Sa full scaling', d: 175, v: true, son: true, vues: 'env. 120 k vues cumulées',
      t: 'Même principe : une partie condensée en moins de trois minutes, pensée pour TikTok, Instagram et YouTube Shorts.',
      c: ['Condensé de partie', 'Format vertical'] },
  ],
  subathon: [
    // aff : l'affiche du lecteur et de la vignette, ici l'écran d'intro du live plutôt que la miniature YouTube.
    { yt: 'UmR2lNeUhEk', n: 'Best-of, 18 jours de stream', d: 6007, vues: '2,6 k vues', aff: 'assets/subathon/intro.jpg',
      t: 'Dix-huit jours de live ramenés à 1 h 40. J\'ai dérushé les rediffusions jour après jour pour ne garder que les meilleurs moments, puis resserré le montage pour qu\'il reste dynamique jusqu\'au bout.',
      c: ['Dérush', 'Montage long', 'Rythme', 'Premiere Pro'] },
    { src: 'assets/subathon/direct-ouverture.mp4', n: 'Le live démarre', d: 15,
      t: 'Ce que voyaient les spectateurs au début de chaque live : l\'écran d\'attente, la transition, puis la scène pleine caméra avec le logo, le chrono, le chat et le prochain palier. J\'ai dessiné et animé chaque élément, le développeur les a intégrés au stream.',
      c: ['Direction artistique', 'Motion design', 'After Effects', 'Photoshop'] },
    { src: 'assets/subathon/alerte-plus20.mp4', n: 'Une alerte en live', d: 7,
      t: 'Vingt abonnements offerts d\'un coup. Avec le développeur, on a créé des alertes qui s\'adaptent au nombre d\'abonnements : au-delà de cinq, l\'animation change, pour donner de la vie au stream.',
      c: ['Animation', 'After Effects', 'Travail avec un développeur'] },
    { yt: 'kpc1Vl6GA2A', n: 'L\'interview, scène à deux caméras', d: 3187, vues: '2,6 k vues', debut: 600,
      t: 'Un palier d\'abonnés débloquait l\'interview de Nicolas Perez, coach reconnu de la scène esport League of Legends. J\'ai préparé pour l\'occasion une scène à deux caméras, dans la charte du subathon.',
      c: ['Habillage de live', 'Scène à deux caméras'] },
    // Formats courts publiés pendant le subathon.
    { src: 'assets/subathon/short-ireaz.mp4', n: 'Short, en 1 contre 5', d: 48, v: true, son: true, vues: 'env. 320 k vues cumulées',
      t: 'Le format court le plus vu du subathon, TikTok et Instagram cumulés. Un moment du live recadré en vertical, titré et rythmé pour TikTok, Instagram et YouTube Shorts.',
      c: ['Format vertical', 'Titrage', 'Rythme'] },
    { yt: 'rhZps01VYqg', n: 'Short, Un subathon en pétard', d: 41, v: true, vues: 'env. 40 k vues cumulées',
      t: 'Un autre format court publié pendant le live, pour donner envie de rejoindre le stream.',
      c: ['Format vertical'] },
  ],
  lab: [
    { src: 'assets/the-lab/liste-attente.mp4', n: 'Annonce de la liste d\'attente', d: 18,
      t: 'The Lab a été annoncé pendant le subathon : les spectateurs pouvaient s\'inscrire sur la liste d\'attente pour recevoir des promotions. J\'ai conçu et animé cette annonce, entièrement en motion design, pour la diffuser en stream.',
      c: ['Motion design', 'After Effects', 'Sound design'] },
    { src: 'assets/the-lab/annonce.mp4', n: 'Annonce de l\'ouverture', d: 50, v: true,
      t: 'L\'annonce de l\'ouverture de la plateforme, montée au format vertical pour les réseaux de Booshi.',
      c: ['Montage', 'Format vertical'] },
    { yt: 'T8WANNVnHlg', n: 'Pourquoi la soloQ te hante ?', d: 531,
      t: 'La vidéo de présentation de la plateforme, sur la chaîne YouTube de Booshi, avec un habillage volontairement doux pour accompagner l\'explication.',
      c: ['Montage', 'Habillage'] },
  ],
  hotel: [
    // aff : le carton de fin du film (titre et crédits), tiré du fichier d'origine. lire: 'haut' : le bouton passe en haut, les crédits occupent le bas.
    { yt: 'R_Y-L_U5ZvM', n: 'L\'Hôtel Infini', d: 187, aff: 'assets/hotel-infini/carton-fin.jpg', lire: 'haut',
      t: 'Le court-métrage en entier, trois minutes. Je l\'ai co-monté, et j\'ai fait l\'étalonnage et l\'ambiance sonore.',
      c: ['Montage', 'Étalonnage', 'Ambiance sonore'] },
  ],
  perso: [
    { src: 'assets/perso/annonce.mp4', n: 'Pourquoi je crée', d: 20, v: true, son: true,
      t: 'Face caméra, je parle de mon dossier d\'inspirations jamais utilisé et j\'annonce que je prends le temps de créer pour moi. Texte animé calé sur la voix, transitions vers mes références, détourage et effets sous After Effects.',
      c: ['Texte animé', 'Transitions', 'Détourage', 'After Effects'] },
    { id: 1179828857, n: 'Rallye de la Croisette', d: 12, v: true, h: '2141775376-6fcbf63671dbd221a838ce926487b3566f97cba67934d45e80bfe7784ed6da27' },
    { src: 'assets/perso/touch-the-sky.mp4', n: 'Touch the sky', d: 15, son: true,
      t: 'Typographie animée sur des images de randonnée : chaque mot sert de fenêtre sur le plan suivant, puis l\'écran se découpe en plusieurs images.',
      c: ['Typographie animée', 'Masques', 'Écran partagé'] },
    { src: 'assets/perso/motion-design-for-brands.mp4', n: 'Motion Design For Brands', d: 22, son: true,
      t: 'Une animation de présentation : une barre de recherche, un chargement, puis le titre se fait découper, agrandir et peindre par des outils en néon.',
      c: ['Motion design', 'Typographie animée', 'After Effects'] },
    { id: 1179829018, n: 'Messing around', d: 13, v: true, h: '2141775545-05f786096a734f7afdf9be14b593e32903256d34b8234cc89ef4b5dd23f68e4f' },
  ],
};

const miniatureVimeo = (h, vertical, grand) => {
  const taille = vertical ? (grand ? '720x1280' : '270x480') : (grand ? '1280x720' : '320x180');
  return `https://i.vimeocdn.com/video/${h}-d_${taille}`;
};

// Miniature d'un clip, Vimeo ou YouTube. « oar2 » est la miniature verticale des Shorts.
const miniature = (clip, grand) => {
  if (clip.aff) return clip.aff;
  if (clip.src) return clip.src.replace(/\.mp4$/, '.jpg');
  if (!clip.yt) return miniatureVimeo(clip.h, clip.v, grand);
  const qualite = clip.v ? 'oar2' : (grand ? (clip.q || 'maxresdefault') : 'mqdefault');
  return `https://i.ytimg.com/vi/${clip.yt}/${qualite}.jpg`;
};

const deux = (n) => String(n).padStart(2, '0');
const duree = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}:${deux(m)}:${deux(r)}` : `${deux(m)}:${deux(r)}`;
};

// Ce qui s'affiche à côté du nom : la durée, ou le minutage du passage pointé.
const repere = (clip) => (clip.debut ? `à ${duree(clip.debut)}` : duree(clip.d));

const ICONE_LIRE = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.500 0.500l7.500 4.500-7.500 4.500z" fill="currentColor"/></svg>';

/* ---------- Scènes et bacs de clips ---------- */

const scenes = [];

function afficherAffiche(scene, clip, nomProjet) {
  scene.innerHTML = '';
  const img = new Image();
  img.src = miniature(clip, true);
  img.alt = '';
  img.decoding = 'async';
  // Les miniatures YouTube en 4:3 portent des bandes noires : on les rogne.
  if (clip.q === 'sddefault') img.className = 'rogner';
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.className = clip.lire === 'haut' ? 'lire haut' : 'lire';
  bouton.innerHTML = `${ICONE_LIRE}<span>Lire</span><time>${repere(clip)}</time>`;
  bouton.setAttribute('aria-label', `Lire ${clip.n}, ${nomProjet}`);
  bouton.addEventListener('click', () => lire(scene, clip));
  scene.append(img, bouton);
}

function adresseLecteur(clip) {
  if (clip.yt) return `https://www.youtube-nocookie.com/embed/${clip.yt}?autoplay=1&rel=0&playsinline=1${clip.debut ? `&start=${clip.debut}` : ''}`;
  const boucle = clip.d < 20 ? 1 : 0;
  return `https://player.vimeo.com/video/${clip.id}?autoplay=1&loop=${boucle}&title=0&byline=0&portrait=0&dnt=1`;
}

// La note dit ce qu'on regarde : elle change avec le clip choisi.
function decrire(projet, clip) {
  projet.querySelectorAll('.sur-clip').forEach((e) => { e.hidden = !clip.c; });
  const savoir = projet.querySelector('dd.sur-clip');
  if (savoir) savoir.textContent = (clip.c || []).join(', ');
  const note = projet.querySelector('.note');
  if (!note) return;
  const meme = note.dataset.t === (clip.t || '');
  note.dataset.t = clip.t || '';
  note.querySelector('b').textContent = clip.n;
  note.querySelector('span').textContent = clip.t ? ` ${clip.t}` : '';
  note.classList.remove('change');
  if (meme) return; // même texte que le clip précédent : rien à signaler
  void note.offsetWidth; // relance le fondu
  note.classList.add('change');
}

function lire(scene, clip) {
  // Une seule scène joue à la fois : les autres reviennent à leur affiche.
  scenes.forEach((s) => { if (s.scene !== scene && s.enLecture) { afficherAffiche(s.scene, s.courant, s.nom); s.enLecture = false; } });
  const etat = scenes.find((s) => s.scene === scene);
  etat.courant = clip;
  etat.enLecture = true;
  scene.innerHTML = '';
  if (clip.src) {
    // Fichier du site : lecteur du navigateur. Les boucles courtes tournent sans fin.
    const video = document.createElement('video');
    video.src = clip.src;
    video.poster = miniature(clip, true);
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.loop = clip.d < 20;
    video.muted = !clip.son && clip.d < 20;
    video.setAttribute('aria-label', clip.n);
    scene.append(video);
    return;
  }
  const cadre = document.createElement('iframe');
  cadre.src = adresseLecteur(clip);
  cadre.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  cadre.allowFullscreen = true;
  cadre.referrerPolicy = 'strict-origin-when-cross-origin';
  cadre.title = clip.n;
  scene.append(cadre);
}

/* ---------- Projet « souple » : la mise en page suit le format du clip ---------- */
// Clip vertical : la disposition du projet vertical (lecteur 9:16 à gauche, fiche et vignettes rapprochées).
// Clip horizontal : la disposition des autres projets (lecteur 16:9, vignettes dessous, fiche à droite).
// Le script donne la largeur de la colonne du lecteur et sa hauteur ; la feuille de style fait la transition.
const etroit = matchMedia('(max-width: 860px)');
const sansMouvement = matchMedia('(prefers-reduced-motion: reduce)');
const GLISSE = 'cubic-bezier(0.76, 0, 0.24, 1)';
function adapter(projet, clip, anime) {
  if (!projet.classList.contains('souple')) return;
  const scene = projet.querySelector('.scene');
  const bac = projet.querySelector('.bac');
  const vertical = Boolean(clip.v);
  const change = projet.classList.contains('vertical') !== vertical;
  if (etroit.matches) {
    // Écran étroit : une seule colonne, la feuille de style suffit.
    projet.classList.toggle('vertical', vertical);
    projet.style.removeProperty('--col');
    projet.style.removeProperty('--haut');
    projet.style.removeProperty('--bac');
    return;
  }
  // Les deux dispositions : celle du projet vertical (lecteur de 76 % de la hauteur d'écran, 680 px au plus)
  // et celle des autres projets (colonnes 1,65 / 1).
  const style = getComputedStyle(projet);
  const dedans = projet.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - parseFloat(style.columnGap);
  const hauteurVerticale = Math.min(innerHeight * 0.76, 680);
  const largeurVerticale = hauteurVerticale * 9 / 16;
  const largeurHorizontale = dedans * 1.65 / 2.65;
  const largeur = vertical ? largeurVerticale : largeurHorizontale;
  const hauteur = vertical ? hauteurVerticale : largeurHorizontale * 9 / 16;
  // Les vignettes gardent la même largeur dans les deux dispositions : celle qui tient dans la plus étroite des deux places.
  const largeurBac = Math.min(640, largeurHorizontale, dedans - largeurVerticale);
  const poser = () => {
    projet.classList.toggle('vertical', vertical);
    projet.style.setProperty('--col', `${Math.round(largeur)}px`);
    projet.style.setProperty('--haut', `${Math.round(hauteur)}px`);
    projet.style.setProperty('--bac', `${Math.round(largeurBac)}px`);
  };
  if (!anime || !change || sansMouvement.matches) {
    projet.classList.add('fixe');
    poser();
    void scene.offsetWidth;
    projet.classList.remove('fixe');
    return;
  }
  // La grille change d'un coup (les vignettes passent de sous la fiche à sous le lecteur, ou l'inverse).
  // Pour que rien ne saute, deux mouvements sur la même courbe et la même durée que le lecteur :
  // la hauteur du projet va de l'ancienne à la nouvelle (la suite de la page suit sans à-coup),
  // et les vignettes glissent de leur ancienne place à la nouvelle.
  const ancien = { col: projet.style.getPropertyValue('--col'), haut: projet.style.getPropertyValue('--haut') };
  const hauteurAvant = projet.offsetHeight;
  const avant = bac.getBoundingClientRect();
  // 1. L'arrivée, posée sans transition, pour mesurer la hauteur finale.
  projet.classList.add('fixe');
  poser();
  const hauteurApres = projet.offsetHeight;
  // 2. Retour au départ, mais dans la nouvelle grille : c'est de là que partent les vignettes.
  projet.style.setProperty('--col', ancien.col);
  projet.style.setProperty('--haut', ancien.haut);
  projet.style.height = `${hauteurAvant}px`;
  const depart = bac.getBoundingClientRect();
  projet.classList.remove('fixe');
  projet.style.height = '';
  const reglages = { duration: 750, easing: GLISSE };
  projet.animate([{ height: `${hauteurAvant}px` }, { height: `${hauteurApres}px` }], reglages);
  bac.animate([{ transform: `translate(${avant.left - depart.left}px, ${avant.top - depart.top}px)` }, { transform: 'translate(0, 0)' }], reglages);
  // 3. Le lecteur et la colonne partent vers l'arrivée (transition de la feuille de style).
  poser();
}

const projets = [...document.querySelectorAll('[data-projet]')];

projets.forEach((projet) => {
  const clips = CLIPS[projet.dataset.projet];
  if (!clips) return;
  const scene = projet.querySelector('[data-scene]');
  const bac = projet.querySelector('[data-bac]');
  const nom = projet.querySelector('h3').textContent;
  const etat = { scene, nom, courant: clips[0], enLecture: false };
  scenes.push(etat);
  afficherAffiche(scene, clips[0], nom);
  adapter(projet, clips[0], false);
  addEventListener('resize', () => adapter(projet, etat.courant, false));
  etroit.addEventListener('change', () => adapter(projet, etat.courant, false));

  // Un bac ne sert que s'il y a plusieurs clips à choisir.
  if (clips.length < 2) { bac.hidden = true; return; }

  // Les compétences du clip choisi : une ligne en tête de la fiche, à droite.
  const dl = projet.querySelector('.fiche dl');
  if (dl && clips.some((c) => c.c)) dl.insertAdjacentHTML('afterbegin', '<dt class="sur-clip">Sur ce clip</dt><dd class="sur-clip" aria-live="polite"></dd>');
  decrire(projet, clips[0]);

  // Sous les vignettes : ce que j'ai fait sur le clip choisi, pour les projets qui le racontent clip par clip.
  if (clips.some((c) => c.t)) {
    const note = document.createElement('div');
    note.className = 'note';
    note.setAttribute('aria-live', 'polite');
    note.innerHTML = '<p><b></b><span></span></p>';
    bac.append(note);
    // La note garde la hauteur de la plus longue description : les vignettes ne bougent pas quand on change de clip.
    const caler = () => {
      note.style.minHeight = '';
      const haut = Math.max(...clips.map((c) => { decrire(projet, c); return note.offsetHeight; }));
      note.style.minHeight = `${haut}px`;
      decrire(projet, etat.courant);
      note.classList.remove('change');
    };
    caler();
    document.fonts?.ready.then(caler);
    addEventListener('resize', () => { clearTimeout(caler.t); caler.t = setTimeout(caler, 200); });
  }

  clips.forEach((clip, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'clip';
    if (clip.v) b.dataset.v = '';
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.innerHTML = `<span class="vignette" style="background-image:url('${miniature(clip, false)}')"></span>` +
      `<span class="nom"><span></span><time>${repere(clip)}</time>${clip.vues ? '<em class="vues"></em>' : ''}</span>`;
    if (clip.vues) b.querySelector('.vues').textContent = clip.vues;
    b.querySelector('.nom span').textContent = clip.n;
    b.addEventListener('click', () => {
      bac.querySelectorAll('.clip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      decrire(projet, clip);
      adapter(projet, clip, true);
      lire(scene, clip);
    });
    bac.append(b);
  });
});

/* ---------- Transport : un clip par projet, la tête de lecture suit le défilement ---------- */

const transport = document.getElementById('transport');
const piste = document.getElementById('piste');
const timecode = document.getElementById('timecode');

if (transport && piste) {
  const liens = projets.map((p, rang) => {
    const a = document.createElement('a');
    a.href = `#${p.id}`;
    a.style.setProperty('--n', rang); // son rang dans la piste, pour l'ouverture de la page
    a.textContent = p.dataset.court || p.querySelector('h3').textContent;
    a.title = p.querySelector('h3').textContent;
    piste.append(a);
    return a;
  });
  const tete = document.createElement('i');
  tete.className = 'tete';
  piste.append(tete);
  // Sur téléphone, la barre ancrée n'a pas la place pour huit noms : elle affiche celui du projet en cours, et un segment par projet.
  const nomCourant = document.createElement('span');
  nomCourant.className = 'transport-nom';
  nomCourant.setAttribute('aria-hidden', 'true');
  timecode ? timecode.before(nomCourant) : piste.before(nomCourant);

  // Un emplacement garde la hauteur de la barre quand elle s'ancre en bas de l'écran.
  const place = document.createElement('div');
  place.className = 'transport-place';
  transport.before(place);
  place.append(transport);
  const reserver = () => { if (!transport.classList.contains('ancre')) place.style.minHeight = `${transport.offsetHeight}px`; };
  reserver();
  addEventListener('resize', reserver);

  const IMAGES_PAR_SECONDE = 25;
  const SECONDES_PAR_PROJET = 10;
  let attente = false;
  let rangement = 0;

  // La barre s'ancre en bas de l'écran, ou retourne à sa place dans l'ouverture.
  // Sur téléphone, quand les projets sont finis, elle redescend sous l'écran avant de se ranger.
  function ancrer(oui, enDouceur) {
    if (oui) {
      clearTimeout(rangement); rangement = 0;
      transport.classList.remove('sort');
      transport.classList.add('ancre');
      return;
    }
    if (!transport.classList.contains('ancre') || rangement) return;
    if (enDouceur && etroit.matches && !sansMouvement.matches) {
      transport.classList.add('sort');
      rangement = setTimeout(() => { rangement = 0; transport.classList.remove('ancre', 'sort'); }, 450);
      return;
    }
    transport.classList.remove('ancre', 'sort');
  }

  function suivre() {
    attente = false;
    const repere = innerHeight * 0.4;
    // Position dans la « timeline » : numéro du projet en cours, plus l'avancement dans ce projet.
    let position = 0;
    projets.forEach((p, i) => {
      const r = p.getBoundingClientRect();
      if (r.top <= repere) position = i + Math.min(1, Math.max(0, (repere - r.top) / r.height));
    });
    const courant = Math.min(projets.length - 1, Math.floor(position));
    const dansLesProjets = projets[0].getBoundingClientRect().top <= repere && position < projets.length;
    liens.forEach((a, i) => (i === courant && dansLesProjets ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    // Avant le premier projet : « Projets ». Ensuite, le nom du projet en cours (le dernier reste affiché pendant que la barre se range).
    nomCourant.textContent = projets[0].getBoundingClientRect().top <= repere ? liens[courant].textContent : 'Projets';

    const images = Math.round(position * SECONDES_PAR_PROJET * IMAGES_PAR_SECONDE);
    const s = Math.floor(images / IMAGES_PAR_SECONDE);
    if (timecode) timecode.textContent = `00:${deux(Math.floor(s / 60))}:${deux(s % 60)}:${deux(images % IMAGES_PAR_SECONDE)}`;

    // La barre s'ancre en bas dès que son emplacement d'origine sort de l'écran.
    // Passé le dernier projet, la timeline n'a plus rien à suivre : elle se range.
    const finDePage = projets[projets.length - 1].getBoundingClientRect().bottom < innerHeight * 0.55;
    const sortie = place.getBoundingClientRect().bottom < 0;
    if (!sortie) ancrer(false, false);
    else if (finDePage) ancrer(false, true);
    else ancrer(true);

    // La tête de lecture avance dans le clip du projet en cours (les clips n'ont pas tous la même largeur).
    const clip = liens[courant];
    const avance = position >= projets.length ? 1 : position - courant;
    tete.style.left = `${(clip.offsetLeft + clip.offsetWidth * avance).toFixed(1)}px`;
  }
  const demander = () => { if (!attente) { attente = true; requestAnimationFrame(suivre); } };
  addEventListener('scroll', demander, { passive: true });
  addEventListener('resize', demander);
  suivre();
}

/* ---------- Multiviewer d'ouverture ---------- */

const multiview = document.getElementById('multiview');
const tuiles = [...multiview.querySelectorAll('.tuile')];
tuiles.forEach((t) => {
  const affiche = t.dataset.src
    ? t.dataset.src.replace(/\.mp4$/, '.jpg')
    : miniatureVimeo(t.dataset.h, 'v' in t.dataset, t.classList.contains('pgm'));
  t.querySelector('.image').style.backgroundImage = `url('${affiche}')`;
});

const sobre = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);

// Les moniteurs s'allument l'un après l'autre, programme en premier. Chaque lecteur est créé à son tour :
// cinq lecteurs lancés d'un coup figent la page une demi-seconde.
const ECART = 320;
let minuteries = [];
function allumer() {
  if (minuteries.length) return;
  minuteries = tuiles.map((t, i) => setTimeout(() => allumerTuile(t, i), i * ECART));
}
function allumerTuile(t, i) {
  if (t.querySelector('iframe, video')) return;
  const delai = 150;
  if (t.dataset.src) {
    const video = document.createElement('video');
    Object.assign(video, { src: t.dataset.src, muted: true, loop: true, autoplay: true, playsInline: true, tabIndex: -1 });
    video.setAttribute('aria-hidden', 'true');
    video.addEventListener('playing', () => setTimeout(() => video.classList.add('pret'), delai), { once: true });
    t.querySelector('.image').append(video);
    return;
  }
  const cadre = document.createElement('iframe');
  cadre.src = `https://player.vimeo.com/video/${t.dataset.id}?muted=1&autoplay=1&autopause=0&controls=0&loop=1&title=0&byline=0&portrait=0&dnt=1`;
  cadre.allow = 'autoplay';
  cadre.tabIndex = -1;
  cadre.setAttribute('aria-hidden', 'true');
  // La miniature reste visible tant que le lecteur ne joue pas vraiment (voir l'écoute « message » plus bas).
  cadre.dataset.rang = i;
  t.querySelector('.image').append(cadre);
}
function eteindre() {
  minuteries.forEach(clearTimeout);
  minuteries = [];
  tuiles.forEach((t) => t.querySelector('iframe, video')?.remove());
}

// Le lecteur Vimeo prévient quand il est prêt, puis quand l'image avance : c'est là qu'on l'affiche.
window.addEventListener('message', (e) => {
  if (e.origin !== 'https://player.vimeo.com') return;
  const cadre = tuiles.map((t) => t.querySelector('iframe')).find((c) => c && c.contentWindow === e.source);
  if (!cadre) return;
  let msg = e.data;
  if (typeof msg === 'string') { try { msg = JSON.parse(msg); } catch { return; } }
  if (msg.event === 'ready') {
    ['playing', 'timeupdate'].forEach((ev) => cadre.contentWindow.postMessage(JSON.stringify({ method: 'addEventListener', value: ev }), 'https://player.vimeo.com'));
  } else if ((msg.event === 'playing' || msg.event === 'timeupdate') && !cadre.classList.contains('pret') && !cadre.dataset.attente) {
    cadre.dataset.attente = '1';
    setTimeout(() => cadre.classList.add('pret'), 150);
  }
});

// ?calme dans l'adresse coupe la lecture automatique (pratique pour relire la page sans charger cinq vidéos).
const calme = new URLSearchParams(location.search).has('calme');
if (!sobre && !calme) {
  // Les lecteurs attendent la fin de l'ouverture de la page (voir le script en tête d'index.html) : lancés pendant, ils la font saccader.
  let visible = false;
  let libre = Boolean(window.ouvertureFinie);
  const regler = () => (visible && libre ? allumer() : eteindre());
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; regler(); }, { rootMargin: '100px' }).observe(multiview);
  if (!libre) document.addEventListener('ouverture-finie', () => { libre = true; regler(); }, { once: true });
}

/* ---------- Avant, après : la coupe suit le curseur ---------- */

document.querySelectorAll('.compare').forEach((vue) => {
  const curseur = vue.querySelector('input');
  const [avant, apres] = [vue.querySelector('.etiquette.avant'), vue.querySelector('.etiquette.apres')];
  const couper = () => {
    const v = Number(curseur.value);
    vue.style.setProperty('--coupe', `${v}%`);
    // Une étiquette s'efface quand la coupe passe sur elle.
    avant.classList.toggle('cache', v < 16);
    apres.classList.toggle('cache', v > 84);
  };
  curseur.addEventListener('input', couper);
  // Au clavier : des pas de 5 %, début et fin d'un coup.
  curseur.addEventListener('keydown', (e) => {
    const pas = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, Home: -100, End: 100 }[e.key];
    if (!pas) return;
    e.preventDefault();
    curseur.value = Math.min(100, Math.max(0, Number(curseur.value) + pas));
    couper();
  });
  couper();
});

/* ---------- Planches animées : la boucle ne tourne que quand elle est à l'écran ---------- */

const boucles = [...document.querySelectorAll('.planche.boucle video')];
if (boucles.length && !matchMedia('(prefers-reduced-motion: reduce)').matches && !(navigator.connection && navigator.connection.saveData)) {
  const veilleur = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
  }), { threshold: 0.35 });
  boucles.forEach((v) => veilleur.observe(v));
}

/* ---------- Visionneuse : CV et planches s'ouvrent dans la page ---------- */

const visionneuse = document.getElementById('visionneuse');
if (visionneuse && typeof visionneuse.showModal === 'function') {
  const page = document.getElementById('visionneuse-page');
  const legende = document.getElementById('visionneuse-legende');
  const telecharger = document.getElementById('visionneuse-telecharger');
  document.querySelectorAll('[data-voir]').forEach((el) => {
    el.addEventListener('click', (ev) => {
      ev.preventDefault();
      // Plusieurs images séparées par une virgule : les pages du CV, l'une sous l'autre.
      page.replaceChildren(...el.dataset.voir.split(',').map((src, i, toutes) => {
        const image = new Image();
        image.src = src;
        image.alt = (el.dataset.legende || '') + (toutes.length > 1 ? `, page ${i + 1} sur ${toutes.length}` : '');
        return image;
      }));
      legende.textContent = el.dataset.legende || '';
      telecharger.hidden = !el.dataset.telecharger;
      if (el.dataset.telecharger) telecharger.href = el.dataset.telecharger;
      visionneuse.showModal();
      page.scrollTop = 0;
    });
  });
  // Un clic sur le fond sombre ferme, comme la touche Échap.
  visionneuse.addEventListener('click', (ev) => { if (ev.target === visionneuse) visionneuse.close(); });
}

/* ---------- Décor : tous les éléments flottants de la page suivent un peu la souris et le défilement, chacun à sa profondeur ---------- */

const flots = [...document.querySelectorAll('.flot')];
if (flots.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const racine = document.documentElement;
  racine.classList.add('js-flot');
  // Seuls les éléments à l'écran sont suivis. Hors de l'ouverture, ils apparaissent quand on arrive dessus.
  const visibles = new Set();
  const guetteur = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    const flot = e.target.parentElement;
    if (e.isIntersecting) { visibles.add(flot); flot.classList.add('vu'); } else visibles.delete(flot);
  }) || recaler(), { rootMargin: '0px 0px -8% 0px' });
  flots.forEach((f) => guetteur.observe(f.firstElementChild));
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    /* La souris déplace le décor et la lumière. Tout se fait dans une seule boucle, une fois par image :
       on lit d'abord toutes les positions, puis on écrit. Les valeurs sont posées sur les seuls éléments à l'écran,
       jamais sur la page entière (ce qui obligerait le navigateur à tout recalculer à chaque mouvement).
       Sur les deux barres en verre, le reflet et l'éclat du liseré se placent sous le pointeur.
       Sur les outils, on fond entre trois éclairages rendus en 3D : lumière à gauche, au centre, à droite de l'objet.
       Le mouvement est amorti (il rattrape le pointeur en douceur, sans à-coup) et la boucle s'arrête dès qu'il est arrivé. */
    const vitres = [...document.querySelectorAll('.barre, .transport')];
    const logo = document.querySelector('.barre-nom .glace');
    const cible = { x: innerWidth * 0.3, y: 0 }, lumiere = { x: innerWidth * 0.3, y: 0 };
    let enRoute = false, bouge = false, tour = 0;
    // Si la machine peine (images trop espacées pendant que l'effet tourne), on arrête l'effet : le site reste fluide, le décor reste en place.
    let avant = 0, lentes = 0, coupe = false;
    const cote = (c) => Math.round(20 * Math.max(-1, Math.min(1, (lumiere.x - c.left) / (innerWidth * 0.36)))) / 20;
    // Une valeur n'est écrite que si elle a changé : chaque écriture fait redessiner l'élément.
    const poser = (el, nom, valeur) => { const cle = 'v' + nom; if (el[cle] !== valeur) { el[cle] = valeur; el.style.setProperty(nom, valeur); } };
    const eclairerVerre = (el, c) => { poser(el, '--lg', Math.max(0, -c).toFixed(2)); poser(el, '--ld', Math.max(0, c).toFixed(2)); };
    const eclairer = (t) => {
      if (coupe) { enRoute = false; return; }
      if (avant && t - avant < 200) lentes = Math.max(0, lentes + (t - avant > 26 ? 1 : -0.5));
      avant = t;
      if (lentes > 14) { coupe = true; enRoute = false; return; }
      lumiere.x += (cible.x - lumiere.x) * 0.12;
      lumiere.y += (cible.y - lumiere.y) * 0.12;
      // La lumière est douce : la redessiner une image sur trois suffit, et le navigateur respire entre deux.
      const lumiereCeTour = tour++ % 3 === 0;
      // 1. Lire.
      const aLEcran = [...visibles];
      const cadresVitres = vitres.map((v) => v.getBoundingClientRect());
      const cadresOutils = aLEcran.map((f) => (f.dataset.verre === undefined ? (f.dataset.verre = f.querySelector('.glace') ? '1' : '') : f.dataset.verre) ? f.getBoundingClientRect() : null);
      const cadreLogo = logo ? logo.getBoundingClientRect() : null;
      // 2. Écrire.
      if (bouge) {
        const px = (cible.x / innerWidth - 0.5).toFixed(2), py = (cible.y / innerHeight - 0.5).toFixed(2);
        aLEcran.forEach((f) => { poser(f, '--px', px); poser(f, '--py', py); });
      }
      if (lumiereCeTour) vitres.forEach((v, n) => {
        poser(v, '--lx', `${Math.round((lumiere.x - cadresVitres[n].left) / 4) * 4}px`);
        poser(v, '--ly', `${Math.round((lumiere.y - cadresVitres[n].top) / 4) * 4}px`);
      });
      if (lumiereCeTour) aLEcran.forEach((f, n) => {
        if (!cadresOutils[n]) return;
        eclairerVerre(f, cote(cadresOutils[n]));
      });
      // Le logo de la barre est fait du même verre : il prend la lumière de la même façon.
      if (cadreLogo && lumiereCeTour) {
        eclairerVerre(logo, cote(cadreLogo));
      }
      enRoute = Math.abs(cible.x - lumiere.x) + Math.abs(cible.y - lumiere.y) > 0.6 || !lumiereCeTour;
      if (enRoute) requestAnimationFrame(eclairer);
    };
    const relancer = () => { if (!enRoute && !coupe) { enRoute = true; requestAnimationFrame(eclairer); } };
    addEventListener('pointermove', (e) => { cible.x = e.clientX; cible.y = e.clientY; bouge = true; relancer(); }, { passive: true });
    relancer();
  }
  let attente = false;
  const glisser = () => {
    attente = false;
    // La place de chaque élément dans la page est mesurée une fois (et après un redimensionnement) :
    // pendant le défilement, on ne demande plus rien au navigateur, on calcule à partir de la position de la page.
    const liste = [...visibles];
    const aMesurer = liste.filter((f) => f.hautPage === undefined);
    if (aMesurer.length) {
      const hauts = aMesurer.map((f) => f.parentElement.getBoundingClientRect().top + f.offsetTop);
      aMesurer.forEach((f, n) => { f.hautPage = hauts[n] + scrollY; });
    }
    liste.forEach((f) => { const v = ((f.hautPage - scrollY - innerHeight / 2) / innerHeight).toFixed(2); if (f.vsy !== v) { f.vsy = v; f.style.setProperty('--sy', v); } });
  };
  // Après un saut dans la page (clic dans la barre de lecture), un élément qui vient d'entrer à l'écran doit être recalé tout de suite.
  function recaler() { if (!attente) { attente = true; requestAnimationFrame(glisser); } }
  addEventListener('scroll', recaler, { passive: true });
  const remesurer = () => { flots.forEach((f) => { f.hautPage = undefined; }); recaler(); };
  addEventListener('resize', remesurer, { passive: true });
  addEventListener('load', remesurer);
  glisser();
}

/* Le clavier des outils : une rangée de touches en verre, une par logiciel.
   La scène n'est créée que lorsque la section approche de l'écran, et n'est recalculée
   que lorsqu'une touche s'enfonce (survol de la touche ou de son libellé).
   Sans WebGL, la liste HTML sous le canvas suffit : elle porte toute l'information. */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

const bloc = document.getElementById('clavier');
const toile = bloc?.querySelector('canvas');
const libelles = bloc ? [...bloc.querySelectorAll('li')] : [];

function monter() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: toile, antialias: true, powerPreference: 'low-power' });
  } catch { return; } // sans WebGL, les touches plates du CSS restent en place
  bloc.classList.add('en-3d');

  const N = libelles.length;
  const scene = new THREE.Scene();
  // Caméra orthographique : chaque touche tombe exactement au-dessus de sa colonne de texte.
  const camera = new THREE.OrthographicCamera(-N / 2, N / 2, 1, -1, 0.1, 50);
  const hauteurVue = THREE.MathUtils.degToRad(54);
  camera.position.set(0, Math.sin(hauteurVue) * 12, Math.cos(hauteurVue) * 12);
  camera.lookAt(0, 0.2, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  pmrem.dispose();
  const lampe = new THREE.DirectionalLight(0xffffff, 2);
  lampe.position.set(-4, 8, 5);
  scene.add(lampe);

  /* ----- Une touche : un pavé arrondi, plus étroit en haut qu'en bas ----- */

  const COTE = 0.86, HAUT = 0.4, RAYON = 0.15, BISEAU = 0.07;
  function formeTouche() {
    const d = COTE / 2 - BISEAU, f = new THREE.Shape();
    f.moveTo(-d + RAYON, -d);
    f.lineTo(d - RAYON, -d); f.quadraticCurveTo(d, -d, d, -d + RAYON);
    f.lineTo(d, d - RAYON); f.quadraticCurveTo(d, d, d - RAYON, d);
    f.lineTo(-d + RAYON, d); f.quadraticCurveTo(-d, d, -d, d - RAYON);
    f.lineTo(-d, -d + RAYON); f.quadraticCurveTo(-d, -d, -d + RAYON, -d);
    return f;
  }
  let corps = new THREE.ExtrudeGeometry(formeTouche(), {
    depth: HAUT, bevelEnabled: true, bevelThickness: BISEAU, bevelSize: BISEAU, bevelSegments: 8, curveSegments: 16,
  });
  corps.rotateX(-Math.PI / 2);
  corps.computeBoundingBox();
  const bas = corps.boundingBox.min.y, etendue = corps.boundingBox.max.y - bas;
  const p = corps.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) - bas) / etendue, retrait = 1 - 0.17 * t;
    p.setXYZ(i, p.getX(i) * retrait, p.getY(i) - bas, p.getZ(i) * retrait);
  }
  corps = toCreasedNormals(corps, Math.PI / 5);

  const verre = new THREE.MeshPhysicalMaterial({
    color: 0xdfe9ff, roughness: 0.07, metalness: 0,
    transmission: 1, thickness: 1.3, ior: 1.48, dispersion: 4,
    attenuationColor: new THREE.Color(0x4f7dff), attenuationDistance: 1.1,
    iridescence: 0.35, iridescenceIOR: 1.3, iridescenceThicknessRange: [160, 520],
    clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.5,
  });

  /* ----- Les sigles, dessinés sur une texture par touche ----- */

  const css = () => getComputedStyle(document.documentElement);
  const textures = [];
  function ecrireSigles() {
    const encre = css().getPropertyValue('--encre').trim();
    const police = css().getPropertyValue('--texte').trim();
    textures.forEach((tx, i) => {
      const c = tx.image.getContext('2d');
      c.clearRect(0, 0, 256, 256);
      c.fillStyle = encre;
      c.font = `800 118px ${police}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(libelles[i].dataset.t, 128, 136);
      tx.needsUpdate = true;
    });
  }

  const touches = libelles.map((_, i) => {
    const groupe = new THREE.Group();
    groupe.add(new THREE.Mesh(corps, verre));
    const dessin = document.createElement('canvas');
    dessin.width = dessin.height = 256;
    const tx = new THREE.CanvasTexture(dessin);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 4;
    textures.push(tx);
    const sigle = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 0.56),
      new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }),
    );
    sigle.rotation.x = -Math.PI / 2;
    sigle.position.y = HAUT + BISEAU * 2 + 0.004;
    groupe.add(sigle);
    groupe.position.x = i - (N - 1) / 2;
    scene.add(groupe);
    return { groupe, cible: 0, pose: 0 };
  });

  /* ----- Fond : la teinte et le quadrillage de la page, alignés au pixel ----- */

  const dessinFond = document.createElement('canvas');
  const fond = new THREE.CanvasTexture(dessinFond);
  fond.colorSpace = THREE.SRGBColorSpace;
  scene.background = fond;

  function tailler() {
    const largeur = toile.clientWidth, hauteur = toile.clientHeight;
    if (!largeur || !hauteur) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    renderer.setPixelRatio(ratio);
    renderer.setSize(largeur, hauteur, false);
    camera.top = (N / 2) * (hauteur / largeur);
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();

    const v = (nom) => css().getPropertyValue(nom).trim();
    dessinFond.width = Math.round(largeur * ratio);
    dessinFond.height = Math.round(hauteur * ratio);
    const c = dessinFond.getContext('2d');
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.fillStyle = v('--fond');
    c.fillRect(0, 0, largeur, hauteur);
    const maille = parseFloat(v('--maille')) || 56;
    const cadre = toile.getBoundingClientRect();
    const gauche = cadre.left + scrollX, haut = cadre.top + scrollY;
    c.fillStyle = v('--trait');
    for (let x = (maille - (gauche % maille)) % maille; x < largeur; x += maille) c.fillRect(x, 0, 1, hauteur);
    for (let y = (maille - (haut % maille)) % maille; y < hauteur; y += maille) c.fillRect(0, y, largeur, 1);
    // Un halo bleu sous chaque touche, comme un clavier rétroéclairé : le verre le réfracte.
    const n = parseInt(v('--lueur-1').slice(1), 16);
    const teinte = (a) => `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
    const pas = largeur / N;
    for (let i = 0; i < N; i++) {
      const cx = (i + 0.5) * pas, cy = hauteur * 0.56;
      const g = c.createRadialGradient(cx, cy, 0, cx, cy, pas * 0.72);
      g.addColorStop(0, teinte(0.95));
      g.addColorStop(0.55, teinte(0.45));
      g.addColorStop(1, teinte(0));
      c.fillStyle = g;
      c.fillRect(cx - pas, cy - pas, pas * 2, pas * 2);
    }
    fond.needsUpdate = true;
    ecrireSigles();
    demander();
  }

  /* ----- Rendu à la demande ----- */

  let enCours = false;
  function image() {
    enCours = false;
    let bouge = false;
    touches.forEach((t) => {
      t.pose += (t.cible - t.pose) * 0.22;
      if (Math.abs(t.cible - t.pose) > 0.002) bouge = true; else t.pose = t.cible;
      t.groupe.position.y = -0.16 * t.pose;
    });
    renderer.render(scene, camera);
    bloc.classList.add('pret');
    if (bouge) demander();
  }
  function demander() {
    if (enCours) return;
    enCours = true;
    requestAnimationFrame(image);
  }

  const enfoncer = (rang) => {
    touches.forEach((t, i) => { t.cible = i === rang ? 1 : 0; });
    libelles.forEach((li, i) => li.classList.toggle('actif', i === rang));
    demander();
  };
  toile.addEventListener('pointermove', (ev) => {
    const cadre = toile.getBoundingClientRect();
    enfoncer(Math.min(N - 1, Math.max(0, Math.floor(((ev.clientX - cadre.left) / cadre.width) * N))));
  });
  toile.addEventListener('pointerleave', () => enfoncer(-1));
  libelles.forEach((li, i) => {
    li.addEventListener('pointerenter', () => enfoncer(i));
    li.addEventListener('pointerleave', () => enfoncer(-1));
  });

  new ResizeObserver(tailler).observe(toile);
  document.addEventListener('direction', tailler);
  document.fonts?.ready.then(tailler);
  tailler();
}

// La scène ne se crée que lorsque le clavier approche de l'écran.
if (toile && libelles.length) {
  const guet = new IntersectionObserver(([entree]) => {
    if (!entree.isIntersecting) return;
    guet.disconnect();
    monter();
  }, { rootMargin: '300px' });
  guet.observe(bloc);
}

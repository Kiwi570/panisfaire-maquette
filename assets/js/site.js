/* Effets propres à Panisfaire (direction « Le repère du pain »). Le socle gère l'ouverture, les transitions,
   l'en-tête, le menu, les mesures et la bibliothèque d'effets (lignes, mots, cascade, rideau, parallaxe, zoom,
   trace, vitesse, magnétique, incline). Chaque effet propre porte data-effet="nom-du-plan" :
   four, levain, vitrine, filiere, semaine, sourire, coup-de-lame, repere-du-jour, lever-du-jour, passe,
   jauges-egalim, repere-devis, itineraire, panier-vide. */
import { demarrer, versObjet, quand, aller, boucle } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordinateur = () => window.matchMedia('(min-width: 761px)').matches;

/* Défilement lié à une section : y en pixels (ou en %) pendant que la section traverse l'écran. */
function glisse(el, de, a, declencheur, unite = 'px') {
  if (!el || !gsap || !ST) return;
  const prop = unite === '%' ? 'yPercent' : 'y';
  gsap.fromTo(el, { [prop]: de }, { [prop]: a, ease: 'none', scrollTrigger: { trigger: declencheur || el, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
}

/* ---------- Accueil : le four se rapproche, puis s'éloigne doucement au défilement. ---------- */
function four() {
  const fig = $('[data-effet="four"]');
  if (!fig) return;
  glisse(fig, 0, 10, $('.hero'), '%');
  /* La chaleur du four respire doucement (boucle arrêtée hors écran et onglet caché). */
  const ch = $('[data-effet="chaleur"]');
  if (ch) boucle(ch, (dt, t) => {
    const v = 0.34 + 0.2 * Math.sin(t * 1.1) + 0.06 * Math.sin(t * 3.7);
    ch.style.opacity = v.toFixed(3);
    ch.style.transform = `scale(${(1 + 0.05 * Math.sin(t * 0.7)).toFixed(3)})`;
  });
}

/* ---------- Levain : les bulles montent avec le défilement (aucune boucle autonome). ---------- */
function levain() {
  $$('[data-effet="levain"]').forEach((b) => {
    const section = b.closest('section');
    const bulles = $$('span', b);
    const vit = bulles.map((_, i) => 90 + ((i * 37) % 110));
    ST.create({
      trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.5,
      onUpdate: (st) => {
        const p = st.progress;
        bulles.forEach((s, i) => { s.style.transform = `translate3d(0, ${(-p * vit[i] * 2.2).toFixed(1)}px, 0)`; });
        b.style.transform = `scale(${(0.96 + p * 0.08).toFixed(3)})`;
      },
    });
  });
}

/* ---------- Vitrine : la rangée glisse à l'horizontale pendant que la section passe (ordinateur). ---------- */
function vitrine() {
  const piste = $('[data-effet="vitrine"]');
  if (!piste || !ST) return;
  const fenetre = piste.parentElement, section = piste.closest('section');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const distance = () => Math.max(0, piste.scrollWidth - fenetre.clientWidth);
    const tw = gsap.fromTo(piste, { x: 0 }, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: section, start: 'top 85%', end: 'bottom 15%', scrub: 0.7, invalidateOnRefresh: true } });
    fenetre.removeAttribute('tabindex');
    /* Sur ordinateur, les cartes hors de la fenêtre ne prennent pas le focus : les mêmes fiches sont sur la page Nos pains. */
    $$('.pain-lien', piste).forEach((a) => a.setAttribute('tabindex', '-1'));
    /* Au clavier : la carte qui reçoit le focus est amenée à l'écran en faisant défiler la page. */
    const focus = (e) => {
      const li = e.target.closest('.pain');
      if (!li || !tw.scrollTrigger) return;
      const st = tw.scrollTrigger, d = distance();
      if (!d) return;
      const p = Math.min(1, Math.max(0, (li.offsetLeft - fenetre.clientWidth * 0.3) / d));
      window.scrollTo(0, st.start + (st.end - st.start) * p);
    };
    piste.addEventListener('focusin', focus);
    return () => { piste.removeEventListener('focusin', focus); fenetre.setAttribute('tabindex', '0'); $$('.pain-lien', piste).forEach((a) => a.removeAttribute('tabindex')); };
  });
}

/* ---------- Du champ au fournil : le fil doré se trace au défilement. ---------- */
function filiere() {
  const fil = $('[data-effet="filiere"]');
  if (!fil) return;
  const mm = gsap.matchMedia();
  const st = { trigger: fil.closest('.filiere-etapes'), scrub: 0.5, invalidateOnRefresh: true };
  mm.add('(min-width: 561px)', () => { gsap.fromTo(fil, { scaleX: 0, scaleY: 1 }, { scaleX: 1, scaleY: 1, ease: 'none', scrollTrigger: { ...st, start: 'top 85%', end: 'bottom 70%' } }); });
  mm.add('(max-width: 560px)', () => { gsap.fromTo(fil, { scaleY: 0, scaleX: 1 }, { scaleY: 1, scaleX: 1, ease: 'none', scrollTrigger: { ...st, start: 'top 70%', end: 'bottom 60%' } }); });
}

/* ---------- La semaine : jour d'aujourd'hui, repères qui tombent sur le plan de l'Erdre. ---------- */
function semaine() {
  $$('[data-semaine]').forEach((s) => {
    const aujourdhui = window.panisJour ? window.panisJour() : new Date().getDay();
    const boutons = $$('[data-jour-bouton]', s);
    const panneaux = $$('.semaine-jour', s);
    const lieux = $$('.carte-lieu', s);
    let vu = false;
    const choisir = (n, poser = true) => {
      boutons.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.jourBouton === n)));
      let liste = [];
      panneaux.forEach((p) => { const ok = +p.dataset.jour === n; p.classList.toggle('actif', ok); if (ok) liste = (p.dataset.lieux || '').split(' ').filter(Boolean); });
      if (!poser) return;
      lieux.forEach((g) => g.classList.remove('actif'));
      void s.offsetWidth; /* relance l'animation de chute */
      liste.forEach((k, i) => { const g = lieux.find((x) => x.dataset.lieu === k); if (g) { g.style.setProperty('--i', i); g.classList.add('actif'); } });
    };
    boutons.forEach((b) => {
      if (+b.dataset.jourBouton === aujourdhui) b.classList.add('est-aujourdhui');
      b.addEventListener('click', () => choisir(+b.dataset.jourBouton, true));
    });
    choisir(aujourdhui, false);
    ST.create({ trigger: s, start: 'top 65%', once: true, onEnter: () => { if (!vu) { vu = true; choisir(aujourdhui, true); } } });
    s.__poser = () => { vu = true; choisir(aujourdhui, true); };
    glisse($('[data-effet="semaine"]', s), 24, -24, s);
  });
}

/* ---------- Appel final : la photo ronde se redresse au défilement (la boule « sourit »). ---------- */
function sourire() {
  $$('[data-effet="sourire"]').forEach((r) => {
    gsap.fromTo(r, { rotate: -32 }, { rotate: 0, ease: 'none', scrollTrigger: { trigger: r, start: 'top bottom', end: 'center 55%', scrub: 0.6, invalidateOnRefresh: true } });
  });
}

/* ---------- Pros : jauges EGAlim qui se remplissent ; repère du devis. ---------- */
function egalim() {
  const j = $('[data-effet="jauges-egalim"]');
  if (j) {
    ST.create({ trigger: j.closest('section'), start: 'top 60%', once: true, onEnter: () => j.classList.add('jauges-pleines') });
    glisse(j, 24, -24, j.closest('section'));
  }
  glisse($('[data-effet="repere-devis"]'), 40, -40, $('#devis'));
}

/* ---------- Ouvertures des pages intérieures, jouées à la fin de l'intro ou pendant le retrait du voile. ---------- */
function ouverturePage(delai = 0) {
  if (!gsap) return;
  const lame = $('[data-effet="coup-de-lame"]');
  if (lame && !lame.classList.contains('lame-ouverte')) {
    const media = $('.tete-media', lame), trait = $('.lame-trait', lame);
    gsap.timeline({ delay: delai })
      .fromTo(trait, { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 1, duration: 0.32, ease: 'power2.in' })
      .fromTo(media, { clipPath: 'polygon(0% 100%, 0% 100%, 100% 0%, 100% 0%)' }, { clipPath: 'polygon(0% 0%, 0% 100%, 100% 100%, 100% 0%)', duration: 0.9, ease: 'power3.inOut' }, 0.28)
      .to(trait, { opacity: 0, duration: 0.3 }, 0.55)
      .call(() => lame.classList.add('lame-ouverte'));
  }
  const etal = $('[data-effet="repere-du-jour"]');
  if (etal) setTimeout(() => etal.classList.add('repere-pose'), delai * 1000 + 250);
  const aube = $('.tete-aube');
  if (aube) gsap.fromTo(aube, { opacity: 0.8 }, { opacity: 0, duration: 1.6, ease: 'power2.out', delay: delai });
  const passe = $('[data-effet="passe"]');
  if (passe) gsap.fromTo(passe, { xPercent: 6, scale: 1.12 }, { xPercent: 0, scale: 1, duration: 1.5, ease: 'power3.out', delay: delai });
  const iti = $('[data-effet="itineraire"]');
  if (iti) gsap.fromTo(iti, { y: -70, opacity: 0, scale: 0.7 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2.2)', delay: delai + 0.7 });
  const panier = $('[data-effet="panier-vide"]');
  if (panier) gsap.fromTo(panier, { rotate: -3, y: 16 }, { rotate: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)', delay: delai });
}

/* Mouvement au défilement des ouvertures intérieures (il continue après l'arrivée). */
function ouverturesAuDefilement() {
  const lame = $('[data-effet="coup-de-lame"]'); if (lame) glisse(lame, 0, 8, lame.closest('section'), '%');
  const etal = $('[data-effet="repere-du-jour"]'); if (etal) glisse(etal, 0, 7, etal.closest('section'), '%');
  const fond = $('[data-effet="lever-du-jour"]'); if (fond) glisse(fond, 0, 14, fond.closest('section'), '%');
  const passe = $('[data-effet="passe"]'); if (passe) glisse(passe, 0, 12, passe.closest('section'), '%');
  const panier = $('[data-effet="panier-vide"]'); if (panier) glisse(panier.querySelector('.media'), 0, 6, panier.closest('section'), '%');
}

/* ---------- Catalogue : filtres (gardés dans l'adresse), compte des recettes. ---------- */
function catalogue() {
  const cat = $('[data-catalogue]');
  if (!cat) return;
  const boutons = $$('[data-filtre]', cat), fiches = $$('.fiche', cat), compte = $('[data-compte]', cat);
  const appliquer = (f, defiler) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    let n = 0;
    fiches.forEach((x) => {
      const ok = f === 'tous' || x.dataset.categorie === f;
      x.hidden = !ok;
      x.classList.remove('fiche-sort');
      if (ok) { n++; void x.offsetWidth; x.classList.add('fiche-sort'); }
    });
    if (compte) compte.textContent = compte.dataset.compte.replace('{n}', n);
    const url = new URL(location.href);
    if (f === 'tous') url.searchParams.delete('filtre'); else url.searchParams.set('filtre', f);
    history.replaceState(history.state, '', url);
    if (defiler && cat.getBoundingClientRect().top < 0) aller(cat);
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre, true)));
  const depart = new URLSearchParams(location.search).get('filtre');
  if (depart && boutons.some((b) => b.dataset.filtre === depart)) appliquer(depart, false);
}

/* ---------- Horaires : la ligne d'aujourd'hui. ---------- */
function horaires() {
  const j = window.panisJour ? window.panisJour() : new Date().getDay();
  $$(`[data-horaire-jour="${j}"]`).forEach((tr) => tr.classList.add('aujourdhui'));
}

function etatFinal() {
  if (!gsap) return;
  gsap.set('.ouverture-chute', { y: 0 });
  const lame = $('[data-effet="coup-de-lame"]');
  if (lame) { lame.classList.add('lame-ouverte'); gsap.set($('.tete-media', lame), { clipPath: 'polygon(0% 0%, 0% 100%, 100% 100%, 100% 0%)' }); gsap.set($('.lame-trait', lame), { opacity: 0 }); }
  const etal = $('[data-effet="repere-du-jour"]'); if (etal) etal.classList.add('repere-pose');
  const aube = $('.tete-aube'); if (aube) gsap.set(aube, { opacity: 0 });
  const passe = $('[data-effet="passe"]'); if (passe) gsap.set(passe, { xPercent: 0, scale: 1 });
  const iti = $('[data-effet="itineraire"]'); if (iti) gsap.set(iti, { y: 0, opacity: 1, scale: 1 });
  const panier = $('[data-effet="panier-vide"]'); if (panier) gsap.set(panier, { rotate: 0, y: 0 });
  const jauges = $('[data-effet="jauges-egalim"]'); if (jauges) jauges.classList.add('jauges-pleines');
  $$('[data-semaine]').forEach((s) => s.__poser && s.__poser());
  gsap.set('.hero-media img', { scale: 1 });
}

demarrer({
  preparer() {
    if (!gsap || !ST) return;
    const etapes = [four, levain, vitrine, filiere, semaine, sourire, egalim, ouverturesAuDefilement, catalogue, horaires];
    etapes.forEach((f) => { try { f(); } catch (err) { console.error('[panisfaire]', f.name, err); } });
  },
  /* Intro (2,3 s) : le repère du logo tombe et rebondit sur le seigle, le nom apparaît, puis le repère glisse jusqu'à
     l'objet d'ouverture de la page et l'écran s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    versObjet(tl, { a: 1.0 });
    tl.fromTo('.ouverture-chute', { y: () => -window.innerHeight * 0.26 }, { y: 0, duration: 0.75, ease: 'bounce.out', immediateRender: true }, 0.05)
      .fromTo('.ouverture-ombre', { opacity: 0, scaleX: 0.4 }, { opacity: 1, scaleX: 1, duration: 0.7, ease: 'power2.in' }, 0.05)
      .fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.08 }, 0.4)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-ombre', { opacity: 0, duration: 0.22 }, 0.86);
    if ($('.hero-media img')) tl.fromTo('.hero-media img', { scale: 1.12 }, { scale: 1, duration: 1.3, ease: 'power2.out', immediateRender: false }, 1.0);
    tl.call(() => ouverturePage(0), null, 1.45);
    return tl;
  },
  etatFinal,
  arrivee() { ouverturePage(0.15); },
});

/* Le calcul de la semaine et des statuts ne dépend pas de l'intro : rien à attendre. */
quand('pret', () => {});

/* Accueil de Panisfaire : le four, la promesse, la vitrine, du champ au fournil, la semaine, les boulangers,
   la commande, les pros, les labels, l'appel final. Chaque section a au moins un effet au défilement. */
import { html } from '../../outils/gabarit.mjs';
import { img, statut, semaine, boutiques, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-four-1280.webp' };

export default (c) => {
  const P = c.donnees.pains;
  const vitrine = P.produits.filter((p) => p.vitrine);
  const cat = Object.fromEntries(P.categories.map((x) => [x.cle, x.nom]));
  return html`
<section class="hero" id="debut">
  <div class="hero-photo" style="background-image:url(${c.donnees.flous['ouverture-four']})">
    ${img(c, 'ouverture-four', { priorite: true, classe: 'hero-media', sizes: '100vw', attrs: 'data-effet="four"' })}
    <span class="hero-chaleur" aria-hidden="true" data-effet="chaleur"></span>
    <span class="hero-cible" data-iris-centre aria-hidden="true"></span>
  </div>
  <div class="hero-texte conteneur">
    <p class="surtitre masque-ecran-tres-bas" data-anime>${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="lignes"><span class="hero-l1">${c.t('accueil.hero.titre1')}</span> <span class="hero-l2">${c.tb('accueil.hero.titre2')}</span></h1>
    <p class="hero-intro masque-ecran-bas" data-anime>${c.t('accueil.hero.texte')}</p>
    <p class="actions" data-anime>
      <a class="bouton" href="#semaine" data-action-principale data-survol="magnetique">${c.t('accueil.hero.action')}</a>
      ${c.lien('marches', { ancre: 'commander', classe: 'bouton bouton--contour bouton--clair', texte: c.t('accueil.hero.commander') })}
    </p>
    <p class="hero-statut">${statut(c, 'statut--clair', true)}</p>
  </div>
</section>

<section class="promesse" id="promesse">
  <div class="conteneur">
    <h2 class="surtitre" data-anime>${c.t('accueil.promesse.surtitre')}</h2>
    <blockquote class="promesse-citation">
      <p data-anime="mots">${c.t('accueil.promesse.citation')}</p>
      <footer data-anime>${c.t('accueil.promesse.signature')}</footer>
    </blockquote>
    <ul class="trois" data-anime="cascade">
      <li class="trois-item trois-item--levain">
        <div class="trois-visuel bulles" data-effet="levain" data-visuel aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <h3>${c.t('accueil.promesse.levainTitre')}</h3><p>${c.t('accueil.promesse.levainTexte')}</p>
      </li>
      <li class="trois-item">
        ${img(c, 'ble-recolte', { classe: 'trois-media', sizes: '(max-width: 760px) 40vw, 14vw' })}
        <h3>${c.t('accueil.promesse.bleTitre')}</h3><p>${c.t('accueil.promesse.bleTexte')}</p>
      </li>
      <li class="trois-item">
        ${img(c, 'grok/sel', { classe: 'trois-media', sizes: '(max-width: 760px) 40vw, 14vw' })}
        <h3>${c.t('accueil.promesse.selTitre')}</h3><p>${c.t('accueil.promesse.selTexte')}</p>
      </li>
    </ul>
  </div>
</section>

<section class="vitrine" id="vitrine" data-vitrine>
  <div class="conteneur vitrine-tete">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.vitrine.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.vitrine.titre')}</h2>
    </div>
    <div>
      <p data-anime>${c.t('accueil.vitrine.texte')}</p>
      <p data-anime>${c.lien('pains', { ancre: 'catalogue', classe: 'lien-fleche', texte: c.t('accueil.vitrine.tout') })}</p>
    </div>
  </div>
  <div class="vitrine-fenetre" tabindex="0" role="region" aria-label="${c.s('accueil.vitrine.region')}" data-galerie>
    <ul class="vitrine-piste" data-effet="vitrine">
      ${vitrine.map((p) => html`<li class="pain" data-fx="vitesse" data-fx-force="2">
        <a class="pain-lien" href="${c.url('pains', 'pain-' + p.id)}" data-libelle="${c.libelle('pains')}">
          ${img(c, p.image, { classe: 'pain-media', sizes: '(max-width: 760px) 70vw, 24vw' })}
          <span class="pain-cat">${cat[p.categorie]}</span>
          <h3>${p.nom}</h3>
          <p>${p.texte}</p>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

<section class="filiere" id="filiere">
  <div class="conteneur">
    <div class="filiere-tete">
      <p class="surtitre" data-anime>${c.t('accueil.filiere.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.filiere.titre')}</h2>
      <p data-anime>${c.t('accueil.filiere.texte')}</p>
    </div>
    <div class="filiere-etapes">
      <span class="filiere-fil" aria-hidden="true"><span class="filiere-fil-trace" data-effet="filiere"></span></span>
      ${[['grok/champ', 'e1'], ['grok/meule', 'e2'], ['grok/levain', 'e3'], ['vitrine-fournil', 'e4']].map(([im, e], i) => html`<article class="etape">
        ${img(c, im, { classe: 'etape-media', sizes: '(max-width: 560px) 100vw, (max-width: 900px) 50vw, 24vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <div class="etape-texte">
          <span class="etape-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <h3 data-anime="lignes">${c.t('accueil.filiere.' + e + 'Titre')}</h3>
          <p data-anime>${c.t('accueil.filiere.' + e + 'Texte')}</p>
        </div>
      </article>`)}
    </div>
    <p class="filiere-lien" data-anime>${c.lien('fournil', { classe: 'bouton bouton--contour', texte: c.t('accueil.filiere.lien') })}</p>
  </div>
</section>

${semaine(c)}

<section class="fondateurs" id="boulangers">
  <div class="conteneur duo">
    ${img(c, 'fondateurs', { classe: 'fondateurs-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('accueil.fondateurs.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.fondateurs.titre')}</h2>
      <p data-anime>${c.t('accueil.fondateurs.texte1')}</p>
      <p data-anime>${c.t('accueil.fondateurs.texte2')}</p>
      <blockquote class="citation" data-anime><p>${c.t('accueil.fondateurs.citation')}</p></blockquote>
      <p data-anime>${c.lien('fournil', { ancre: 'histoire', classe: 'lien-fleche', texte: c.t('accueil.fondateurs.lien') })}</p>
    </div>
  </div>
</section>

<section class="commande" id="commande">
  <div class="conteneur duo duo--inverse">
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('accueil.commande.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.commande.titre')}</h2>
      <p data-anime>${c.t('accueil.commande.texte')}</p>
      <ol class="etapes-num" data-anime="cascade">
        <li>${c.t('accueil.commande.e1')}</li><li>${c.t('accueil.commande.e2')}</li><li>${c.t('accueil.commande.e3')}</li><li>${c.t('accueil.commande.e4')}</li>
      </ol>
      <p class="petit-titre" data-anime>${c.t('accueil.commande.lieux')}</p>
      ${boutiques(c)}
    </div>
    ${img(c, 'marche-etal', { classe: 'commande-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="pros-bande sombre" id="pros">
  <div class="conteneur duo">
    ${img(c, 'epi-vert', { classe: 'pros-media', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-fx="zoom"' })}
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('accueil.pros.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.pros.titre')}</h2>
      <p data-anime>${c.t('accueil.pros.texte')}</p>
      <p data-anime>${c.lien('professionnels', { classe: 'bouton', texte: c.t('accueil.pros.lien'), attrs: 'data-survol="magnetique"' })}</p>
    </div>
  </div>
</section>

<section class="labels" id="labels">
  <div class="conteneur labels-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.labels.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.labels.titre')}</h2>
    </div>
    <ul class="labels-liste" data-anime="cascade">
      <li><img src="/assets/images/logo-ab-240.webp" alt="" width="240" height="145" loading="lazy"><span>${c.t('accueil.labels.ab')}</span></li>
      <li><img src="/assets/images/logo-circuit-240.webp" alt="" width="240" height="150" loading="lazy"><span>${c.t('accueil.labels.circuit')}</span></li>
      <li><span class="label-etoile" aria-hidden="true" data-visuel></span><span>${c.t('accueil.labels.remarquable')}</span></li>
    </ul>
  </div>
  <div class="ruban-zone">
    <div class="ruban" id="ruban-partenaires" data-boucle-css data-ruban aria-label="${c.s('accueil.labels.ruban')}" role="region">
      <p>${P.partenaires.map((x) => html`<span>${x.nom}</span>`)}<span aria-hidden="true" class="ruban-double">${P.partenaires.map((x) => html`<span>${x.nom}</span>`)}</span></p>
    </div>
    <button type="button" class="ruban-pause" data-pause-pour="ruban-partenaires" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
  </div>
</section>

${appelFinal(c, {
  titre: c.tb('accueil.fin.titre'), texte: c.t('accueil.fin.texte'), image: 'boule-sourire', avecStatut: true,
  boutons: html`${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.fin.itineraire'), attrs: 'data-survol="magnetique"' })} ${c.lien('marches', { ancre: 'commander', classe: 'bouton bouton--contour', texte: c.t('accueil.fin.commander') })}`,
})}
`;
};

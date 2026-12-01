/* Nos pains : ouverture « coup de lame », catalogue filtrable, épicerie, allergènes, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { img, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'pains', fichier: 'pains', imagePartage: 'pains-ouverture-1280.webp' };

export default (c) => {
  const P = c.donnees.pains;
  const cat = Object.fromEntries(P.categories.map((x) => [x.cle, x.nom]));
  const moments = Object.fromEntries(P.moments.map((m) => [m.pain, m.nom]));
  return html`
<section class="tete tete--scindee" id="debut">
  <div class="conteneur tete-grille">
    <div class="tete-texte">
      <p class="surtitre" data-anime>${c.t('pains.tete.surtitre')}</p>
      <h1 class="tete-titre" data-anime="lignes">${c.t('pains.tete.titre1')} ${c.tb('pains.tete.titre2')}</h1>
      <p class="masque-ecran-bas" data-anime>${c.t('pains.tete.texte')}</p>
      <p class="actions" data-anime>${c.lien('marches', { ancre: 'commander', classe: 'bouton', texte: c.t('pains.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="tete-info" data-info-cle>${c.t('pains.tete.info')}</p>
    </div>
    <div class="tete-photo lame" data-effet="coup-de-lame" data-iris-centre style="background-image:url(${c.donnees.flous['pains-ouverture']})">
      ${img(c, 'pains-ouverture', { priorite: true, classe: 'tete-media', sizes: '(max-width: 760px) 100vw, 46vw' })}
      <span class="lame-trait" aria-hidden="true"></span>
    </div>
  </div>
</section>

<section class="catalogue" id="catalogue" data-catalogue>
  <div class="conteneur">
    <div class="catalogue-tete">
      <h2 class="titre-section" data-anime="lignes">${c.t('pains.catalogue.titre')}</h2>
      <div class="filtres" role="group" aria-label="${c.s('pains.catalogue.filtres')}" data-anime>
        <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('pains.catalogue.tous')}</button>
        ${P.categories.map((k) => html`<button type="button" class="filtre" data-filtre="${k.cle}" aria-pressed="false">${k.nom}</button>`)}
      </div>
      <p class="catalogue-compte" aria-live="polite" data-compte="${c.s('pains.catalogue.compte')}">${c.t('pains.catalogue.compte', { n: P.produits.length })}</p>
    </div>
    <ul class="fiches">
      ${P.produits.map((p) => html`<li class="fiche" id="pain-${p.id}" data-categorie="${p.categorie}" data-fx="vitesse" data-fx-force="1.5">
        <div class="fiche-photo" data-survol="incline" data-survol-force="5">${img(c, p.image, { classe: 'fiche-media', sizes: '(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 30vw' })}</div>
        <p class="pain-cat">${cat[p.categorie]}</p>
        <h3>${p.nom}</h3>
        <p>${p.texte}</p>
        ${moments[p.id] ? html`<p class="fiche-ideal"><span>${c.t('pains.catalogue.idealPour')}</span> ${moments[p.id]}</p>` : ''}
        <details class="fiche-ingredients" open><summary>${c.t('pains.catalogue.ingredients')}</summary><p>${p.ingredients}</p></details>
        <p class="fiche-commande">${c.lien('marches', { ancre: 'commander', classe: 'lien-fleche', texte: c.t('commande.cePain'), attrs: 'data-ouvre-commande' })}</p>
      </li>`)}
    </ul>
    <script>if (matchMedia('(max-width: 640px)').matches) document.querySelectorAll('.fiche-ingredients[open]').forEach(function (d) { d.removeAttribute('open'); });</script>
  </div>
</section>

<section class="epicerie" id="epicerie">
  <div class="conteneur duo">
    ${img(c, 'grok/epicerie', { classe: 'epicerie-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe"' })}
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('pains.epicerie.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('pains.epicerie.titre')}</h2>
      <p data-anime>${c.t('pains.epicerie.texte')}</p>
      <ul class="liste-epis" data-anime="cascade">${P.epicerie.map((x) => html`<li>${x}</li>`)}</ul>
      <p class="petit" data-anime>${c.t('pains.epicerie.bientot')}</p>
    </div>
  </div>
</section>

<section class="allergenes sombre" id="allergenes">
  <div class="conteneur duo duo--inverse">
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('pains.allergenes.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('pains.allergenes.titre')}</h2>
      <p data-anime>${c.t('pains.allergenes.texte')}</p>
      <p data-anime>${c.t('pains.allergenes.traces')}</p>
      <p class="actions" data-anime><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('pains.allergenes.appeler')} · ${c.site.contact.telephone}</a></p>
    </div>
    ${img(c, 'grok/meule', { classe: 'allergenes-media', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

${appelFinal(c, {
  titre: c.tb('pains.fin.titre'), texte: c.t('pains.fin.texte'), image: 'geste-figues', effet: 'sourire',
  boutons: html`${c.lien('marches', { ancre: 'commander', classe: 'bouton', texte: c.t('pains.fin.commander') })} ${c.lien('marches', { ancre: 'semaine', classe: 'bouton bouton--contour', texte: c.t('pains.fin.marches') })}`,
})}
`;
};

/* Le fournil : ouverture plein cadre « lever du jour », histoire, levain, filière, gestes, partenaires, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { img, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'fournil', fichier: 'fournil', imagePartage: 'grok/fournil-ouverture-1280.webp' };

export default (c) => {
  const P = c.donnees.pains;
  return html`
<section class="tete tete--plein" id="debut">
  <div class="tete-fond" data-effet="lever-du-jour" style="background-image:url(${c.donnees.flous['grok/fournil-ouverture']})">${img(c, 'grok/fournil-ouverture', { priorite: true, classe: 'tete-fond-media', sizes: '100vw' })}<span class="tete-aube" aria-hidden="true"></span></div>
  <div class="conteneur tete-plein-texte">
    <p class="surtitre" data-anime>${c.t('fournil.tete.surtitre')}</p>
    <h1 class="tete-titre tete-titre--geant" data-anime="lignes" data-iris-centre>${c.t('fournil.tete.titre1')} ${c.tb('fournil.tete.titre2')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('fournil.tete.texte')}</p>
    <p class="actions" data-anime>${c.lien('pains', { classe: 'bouton', texte: c.t('fournil.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="tete-info" data-info-cle>${c.t('fournil.tete.info')}</p>
  </div>
</section>

<section class="histoire" id="histoire">
  <div class="conteneur duo">
    ${img(c, 'fondateurs', { classe: 'fondateurs-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-anime="rideau"' })}
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('fournil.histoire.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('fournil.histoire.titre')}</h2>
      <p data-anime>${c.t('fournil.histoire.texte1')}</p>
      <p data-anime>${c.t('fournil.histoire.texte2')}</p>
      <p data-anime>${c.t('fournil.histoire.texte3')}</p>
    </div>
  </div>
</section>

<section class="levain sombre" id="levain">
  <div class="levain-fond">${img(c, 'grok/levain', { classe: 'levain-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}</div>
  <div class="conteneur levain-texte">
    <div class="levain-carte">
      <div class="bulles bulles--carte" data-effet="levain" data-visuel aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
      <p class="surtitre" data-anime>${c.t('fournil.levain.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('fournil.levain.titre')}</h2>
      <p data-anime>${c.t('fournil.levain.texte')}</p>
      <p class="petit" data-anime>${c.t('fournil.levain.texte2')}</p>
    </div>
  </div>
</section>

<section class="filiere-trois" id="filiere">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('fournil.filiere.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.tb('fournil.filiere.titre')}</h2>
    <ul class="trois-cartes">
      ${[['grok/champ', 'ble'], ['grok/meule', 'farine'], ['grok/sel', 'sel']].map(([im, k], i) => html`<li class="carte-filiere" data-fx="vitesse" data-fx-force="2">
        ${img(c, im, { classe: 'carte-filiere-media', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 3' })}
        <span class="etape-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <h3>${c.t('fournil.filiere.' + k + 'Titre')}</h3>
        <p>${c.t('fournil.filiere.' + k + 'Texte')}</p>
      </li>`)}
    </ul>
    <blockquote class="citation citation--grande" data-anime><p>${c.t('fournil.filiere.citation')}</p></blockquote>
  </div>
</section>

<section class="gestes" id="gestes">
  <div class="conteneur gestes-grille">
    <div class="gestes-texte">
      <p class="surtitre" data-anime>${c.t('fournil.gestes.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('fournil.gestes.titre')}</h2>
      <p data-anime>${c.t('fournil.gestes.texte')}</p>
    </div>
    ${img(c, 'vitrine-fournil', { classe: 'geste geste--1', sizes: '(max-width: 760px) 100vw, 40vw', alt: c.s('fournil.gestes.a1'), attrs: 'data-anime="rideau"' })}
    ${img(c, 'geste-figues', { classe: 'geste geste--2', sizes: '(max-width: 760px) 100vw, 30vw', alt: c.s('fournil.gestes.a2'), attrs: 'data-fx="parallaxe"' })}
    ${img(c, 'grok/faconnage', { classe: 'geste geste--3', sizes: '(max-width: 760px) 100vw, 30vw', alt: c.s('fournil.gestes.a3'), attrs: 'data-fx="parallaxe" data-fx-force="14"' })}
  </div>
</section>

<section class="partenaires" id="partenaires">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('fournil.partenaires.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.tb('fournil.partenaires.titre')}</h2>
    <ul class="labels-liste labels-liste--ligne" data-anime="cascade">
      <li><img src="/assets/images/logo-ab-240.webp" alt="" width="240" height="145" loading="lazy"><span>${c.t('fournil.partenaires.ab')}</span></li>
      <li><img src="/assets/images/logo-circuit-240.webp" alt="" width="240" height="150" loading="lazy"><span>${c.t('fournil.partenaires.circuit')}</span></li>
      <li><span class="label-etoile" aria-hidden="true" data-visuel></span><span>${c.t('fournil.partenaires.remarquable')}</span></li>
    </ul>
    <ul class="partenaires-liste" data-anime="cascade">
      ${P.partenaires.map((x) => html`<li><strong>${x.nom}</strong><span>${x.role}</span></li>`)}
    </ul>
  </div>
</section>

${appelFinal(c, {
  titre: c.tb('fournil.fin.titre'), texte: c.t('fournil.fin.texte'), image: 'p-petit-epeautre',
  boutons: html`${c.lien('marches', { ancre: 'semaine', classe: 'bouton', texte: c.t('fournil.fin.marches') })} ${c.lien('pains', { classe: 'bouton bouton--contour', texte: c.t('fournil.fin.pains') })}`,
})}
`;
};

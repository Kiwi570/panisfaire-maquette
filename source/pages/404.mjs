/* Page 404 aux couleurs du fournil, avec son image. */
import { html } from '../../outils/gabarit.mjs';
import { img } from '../gabarits/blocs.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="tete tete--scindee introuvable" id="debut">
  <div class="conteneur tete-grille">
    <div class="tete-texte">
      <h1 class="tete-titre" data-anime="lignes">${c.tb('introuvable.titre')}</h1>
      <p class="masque-ecran-bas" data-anime>${c.t('introuvable.texte')}</p>
      <p class="actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('pains', { classe: 'bouton bouton--contour', texte: c.t('introuvable.pains') })}</p>
      <p class="tete-info" data-info-cle>${c.t('commun.horairesFournil')}</p>
    </div>
    <div class="tete-photo" data-iris-centre data-effet="panier-vide" style="background-image:url(${c.donnees.flous['grok/page-404']})">${img(c, 'grok/page-404', { priorite: true, classe: 'tete-media', sizes: '(max-width: 760px) 100vw, 46vw' })}</div>
  </div>
</section>
`;

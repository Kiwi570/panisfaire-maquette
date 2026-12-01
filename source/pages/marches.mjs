/* Marchés et commande : ouverture sur l'étal (repère du jour), la semaine, le fournil, la commande en ligne, sans internet. */
import { html, brut } from '../../outils/gabarit.mjs';

const ICONES = ["<path d=\"M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z\"/><circle cx=\"12\" cy=\"11\" r=\"2.2\"/>", "<circle cx=\"12\" cy=\"8\" r=\"3.4\"/><path d=\"M5 20c1.2-3.6 4-5.4 7-5.4s5.8 1.8 7 5.4\"/>", "<path d=\"M4 13c0-4 3.6-7 8-7s8 3 8 7c0 2.6-1.4 4.6-3.4 5.6H7.4C5.4 17.6 4 15.6 4 13z\"/><path d=\"M9 9.5l1 2M12 8.6v2.4M15 9.5l-1 2\"/>", "<rect x=\"3.5\" y=\"6\" width=\"17\" height=\"12\" rx=\"2\"/><path d=\"M3.5 10h17M7 14.5h4\"/>"];
import { img, statut, semaine, boutiques, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'marches', fichier: 'marches', imagePartage: 'marche-etal-1000.webp' };

export default (c) => {
  const S = c.donnees.semaine, k = c.site.contact;
  return html`
<section class="tete tete--scindee tete--etal" id="debut">
  <div class="conteneur tete-grille">
    <div class="tete-texte">
      <p class="surtitre" data-anime>${c.t('marches.tete.surtitre')}</p>
      <h1 class="tete-titre" data-anime="lignes">${c.t('marches.tete.titre1')} ${c.tb('marches.tete.titre2')}</h1>
      <p class="masque-ecran-bas" data-anime>${c.t('marches.tete.texte')}</p>
      <p class="actions" data-anime>${c.lien('marches', { ancre: 'commander', classe: 'bouton', texte: c.t('marches.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="tete-statut">${statut(c, '', true)}</p>
    </div>
    <div class="tete-photo etal" data-effet="repere-du-jour" data-iris-centre style="background-image:url(${c.donnees.flous['marche-etal']})">
      ${img(c, 'marche-etal', { priorite: true, classe: 'tete-media', sizes: '(max-width: 760px) 100vw, 40vw' })}
      <img class="etal-repere" src="/assets/images/repere.svg" alt="" width="64" height="85">
    </div>
  </div>
</section>

${semaine(c, { id: 'semaine' })}

<section class="fournil-horaires" id="fournil">
  <div class="conteneur duo">
    ${img(c, 'vitrine-fournil', { classe: 'horaires-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe"' })}
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('marches.fournil.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('marches.fournil.titre')}</h2>
      <p data-anime>${c.t('marches.fournil.texte')}</p>
      <table class="horaires" data-anime>
        <caption class="visuellement-cache">${c.t('marches.fournil.horairesTitre')}</caption>
        <tbody>${S.jours.map((j) => html`<tr data-horaire-jour="${j.n}"><th scope="row">${j.nom}</th><td>${S.fournil.jours.includes(j.n) ? c.t('marches.fournil.ouvert') : c.t('marches.fournil.ferme')}</td></tr>`)}</tbody>
      </table>
      <p class="petit" data-anime>${c.t('marches.fournil.note')}</p>
      <p data-anime>${c.lien('contact', { classe: 'lien-fleche', texte: c.t('marches.fournil.itineraire') })}</p>
    </div>
  </div>
</section>

<section class="commander" id="commander">
  <div class="conteneur">
    <div class="commander-tete">
      <p class="surtitre" data-anime>${c.t('marches.commander.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('marches.commander.titre')}</h2>
      <p data-anime>${c.t('marches.commander.texte')}</p>
    </div>
    <ol class="etapes-cartes" data-anime="cascade">
      ${['e1', 'e2', 'e3', 'e4'].map((e, i) => html`<li><span class="etape-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><svg class="etape-icone" viewBox="0 0 24 24" aria-hidden="true" data-visuel>${brut(ICONES[i])}</svg><p>${c.t('marches.commander.' + e)}</p></li>`)}
    </ol>
    ${boutiques(c)}
  </div>
</section>

<section class="autrement" id="autrement">
  <div class="conteneur duo duo--inverse">
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('marches.autrement.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('marches.autrement.titre')}</h2>
      <p data-anime>${c.t('marches.autrement.telephone')} <a href="tel:${k.telephoneLien}">${k.telephone}</a></p>
      <p data-anime>${c.t('marches.autrement.email')} <span class="selection">${k.emailCommande}</span></p>
      <p data-anime>${c.t('marches.autrement.fetes')}</p>
    </div>
    ${img(c, 'p-boule', { classe: 'autrement-media', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

${appelFinal(c, {
  titre: c.tb('marches.fin.titre'), texte: c.t('marches.fin.texte'), image: 'p-graines',
  boutons: html`${c.lien('contact', { ancre: 'ecrire', classe: 'bouton', texte: c.t('marches.fin.contact') })} ${c.lien('pains', { classe: 'bouton bouton--contour', texte: c.t('marches.fin.pains') })}`,
})}
`;
};

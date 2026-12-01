/* Professionnels : ouverture plein cadre, quatre offres, jauges EGAlim, demande de devis simulée, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { img, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'professionnels', fichier: 'professionnels', imagePartage: 'grok/pros-ouverture-1280.webp' };

export default (c) => {
  const D = (k) => c.t('professionnels.devis.' + k);
  return html`
<section class="tete tete--plein tete--pros" id="debut">
  <div class="tete-fond" data-effet="passe" style="background-image:url(${c.donnees.flous['grok/pros-ouverture']})">${img(c, 'grok/pros-ouverture', { priorite: true, classe: 'tete-fond-media', sizes: '100vw' })}</div>
  <div class="conteneur tete-plein-texte">
    <p class="surtitre" data-anime>${c.t('professionnels.tete.surtitre')}</p>
    <h1 class="tete-titre" data-anime="lignes" data-iris-centre>${c.t('professionnels.tete.titre1')} ${c.tb('professionnels.tete.titre2')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('professionnels.tete.texte')}</p>
    <p class="actions" data-anime><a class="bouton" href="#devis" data-action-principale data-survol="magnetique">${c.t('professionnels.tete.action')}</a></p>
    <p class="tete-info" data-info-cle>${c.t('professionnels.tete.info')}</p>
  </div>
</section>

<section class="offres" id="offres">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('professionnels.offres.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.tb('professionnels.offres.titre')}</h2>
    <ul class="offres-grille" data-anime="cascade">
      ${[['p-meteil', 1], ['p-semi-complet', 2], ['p-sechskorn', 3], ['p-cantuccini', 4]].map(([im, n]) => html`<li class="offre" data-survol="incline" data-survol-force="4">
        ${img(c, im, { classe: 'offre-media', sizes: '(max-width: 760px) 100vw, 24vw', ratio: '4 / 3', alt: c.s('professionnels.offres.a' + n) })}
        <span class="etape-num" aria-hidden="true">0${n}</span>
        <h3>${c.t('professionnels.offres.o' + n + 'Titre')}</h3>
        <p>${c.t('professionnels.offres.o' + n + 'Texte')}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="egalim sombre" id="egalim">
  <div class="conteneur duo">
    <div class="jauges" data-effet="jauges-egalim" data-visuel>
      <div class="jauge" style="--valeur:50"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="jauge-fond" cx="60" cy="60" r="52"/><circle class="jauge-arc" cx="60" cy="60" r="52" pathLength="100"/></svg><p><strong class="jauge-chiffre">50 %</strong><span>${c.t('professionnels.egalim.j1')}</span></p></div>
      <div class="jauge jauge--bio" style="--valeur:20"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="jauge-fond" cx="60" cy="60" r="52"/><circle class="jauge-arc" cx="60" cy="60" r="52" pathLength="100"/></svg><p><strong class="jauge-chiffre">20 %</strong><span>${c.t('professionnels.egalim.j2')}</span></p></div>
    </div>
    <div class="duo-texte">
      <p class="surtitre" data-anime>${c.t('professionnels.egalim.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('professionnels.egalim.titre')}</h2>
      <p data-anime>${c.t('professionnels.egalim.texte')}</p>
      <p class="egalim-note" data-anime>${c.t('professionnels.egalim.note')}</p>
      <p class="petit" data-anime>${c.t('professionnels.egalim.source')}</p>
    </div>
  </div>
</section>

<section class="devis" id="devis">
  <div class="conteneur devis-grille">
    <div class="devis-intro">
      <p class="surtitre" data-anime>${c.t('professionnels.devis.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('professionnels.devis.titre')}</h2>
      <p data-anime>${c.t('professionnels.devis.texte')}</p>
      <img class="devis-repere" src="/assets/images/repere.svg" alt="" width="90" height="119" data-visuel data-effet="repere-devis">
    </div>
    <form class="formulaire" data-formulaire data-anime novalidate>
      <fieldset><legend><span class="etape-num" aria-hidden="true">01</span> ${D('e1')}</legend>
        <div class="champ"><label for="d-type">${D('type')}</label><select id="d-type" name="type" required><option value="">—</option><option>${D('t1')}</option><option>${D('t2')}</option><option>${D('t3')}</option><option>${D('t4')}</option></select></div>
        <div class="champ-duo"><div class="champ"><label for="d-etab">${D('etablissement')}</label><input id="d-etab" name="etablissement" required autocomplete="organization"></div>
        <div class="champ"><label for="d-commune">${D('commune')}</label><input id="d-commune" name="commune" autocomplete="address-level2"></div></div>
      </fieldset>
      <fieldset><legend><span class="etape-num" aria-hidden="true">02</span> ${D('e2')}</legend>
        <div class="champ-duo"><div class="champ"><label for="d-freq">${D('frequence')}</label><select id="d-freq" name="frequence"><option>${D('f1')}</option><option>${D('f2')}</option><option>${D('f3')}</option></select></div>
        <div class="champ"><label for="d-vol">${D('volume')}</label><select id="d-vol" name="volume"><option>${D('v1')}</option><option>${D('v2')}</option><option>${D('v3')}</option></select></div></div>
      </fieldset>
      <fieldset><legend><span class="etape-num" aria-hidden="true">03</span> ${D('e3')}</legend>
        <div class="champ"><label for="d-nom">${D('nom')}</label><input id="d-nom" name="nom" required autocomplete="name"></div>
        <div class="champ-duo"><div class="champ"><label for="d-email">${D('email')}</label><input id="d-email" name="email" type="email" required autocomplete="email"></div>
        <div class="champ"><label for="d-tel">${D('telephone')}</label><input id="d-tel" name="telephone" type="tel" autocomplete="tel"></div></div>
        <div class="champ"><label for="d-msg">${D('message')}</label><textarea id="d-msg" name="message" rows="3"></textarea></div>
      </fieldset>
      <p class="mention-donnees">${D('donnees')} ${c.t('formulaire.confidentialite')}</p>
      <p><button class="bouton" type="submit">${D('envoyer')}</button></p>
      <p data-message-envoi data-texte="${c.s('professionnels.devis.envoye')}" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

${appelFinal(c, {
  titre: c.tb('professionnels.fin.titre'), texte: c.t('professionnels.fin.texte'), image: 'p-riz-sarrasin',
  boutons: html`<a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('professionnels.fin.appeler')}</a> ${c.lien('pains', { classe: 'bouton bouton--contour', texte: c.t('professionnels.fin.pains') })}`,
})}
`;
};

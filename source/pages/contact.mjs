/* Contact : ouverture avec l'itinéraire qui se dessine (Nantes → fournil), coordonnées, formulaire simulé. */
import { html, brut } from '../../outils/gabarit.mjs';
import { img, statut } from '../gabarits/blocs.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'vitrine-fournil-1168.webp' };

export default (c) => {
  const k = c.site.contact, S = c.donnees.semaine;
  const F = (x) => c.t('contact.formulaire.' + x);
  return html`
<section class="tete tete--scindee tete--contact" id="debut">
  <div class="conteneur tete-grille">
    <div class="tete-texte">
      <p class="surtitre" data-anime>${c.t('contact.tete.surtitre')}</p>
      <h1 class="tete-titre" data-anime="lignes">${c.t('contact.tete.titre1')} ${c.tb('contact.tete.titre2')}</h1>
      <p class="contact-adresse" data-anime>${c.t('contact.tete.texte')}</p>
      <p class="actions" data-anime><a class="bouton" href="#ecrire" data-action-principale data-survol="magnetique">${c.t('contact.tete.action')}</a> <a class="bouton bouton--contour" href="tel:${k.telephoneLien}">${k.telephone}</a></p>
      <p class="tete-statut">${statut(c, '', true)}</p>
    </div>
    <figure class="itineraire" data-visuel data-iris-centre>
      <svg viewBox="0 0 600 700" role="img" aria-labelledby="iti-titre" data-fx="trace">
        <title id="iti-titre">${c.t('contact.tete.carteTitre')}</title>
        <circle class="carte-cercle" cx="149" cy="274" r="150"/><circle class="carte-cercle" cx="149" cy="274" r="300"/>
        <path class="carte-loire" d="M-10 668 C 90 650 180 690 300 676 S 470 650 610 672" fill="none"/>
        <path class="carte-erdre" d="M492 18 C 478 90 452 150 430 215 C 414 262 398 300 394 330 C 390 360 372 392 356 426 C 342 456 338 500 342 548 C 346 590 340 630 334 676" fill="none"/>
        <ellipse class="carte-lac" cx="404" cy="296" rx="16" ry="34" transform="rotate(18 404 296)"/>
        ${Object.values(S.lieux).filter((l) => !l.fournil).map((l) => html`<circle class="carte-point" cx="${l.x}" cy="${l.y}" r="6"/>`)}
        <path class="iti-route" data-fx-trait d="M300 640 C 284 590 250 560 232 510 S 196 410 178 360 S 156 300 149 282" fill="none"/>
        <circle class="carte-point carte-point--nantes" cx="300" cy="640" r="10"/>
        <text class="carte-nom carte-nom--fort" x="322" y="628">${c.t('contact.tete.nantes')}</text>
        <g transform="translate(149 274)"><g class="iti-pin" data-effet="itineraire"><path fill="#F8EE62" stroke="#2A1E16" stroke-width="2.5" fill-rule="evenodd" d="M0 0 L-24 -37 A29 29 0 1 1 24 -37 Z M0 -70 A13 13 0 1 0 .01 -70 Z"/></g></g>
        <text class="carte-nom carte-nom--fort" x="188" y="236">${c.t('contact.tete.fournil')}</text>
        <text class="carte-nom" x="188" y="268">${c.t('contact.tete.grandchamp')}</text>
      </svg>
    </figure>
  </div>
</section>

<section class="coordonnees" id="coordonnees">
  <div class="conteneur coordonnees-grille" data-anime="cascade">
    <div class="coord coord--repere" aria-hidden="true"><img src="/assets/images/repere.svg" alt="" width="84" height="111" data-visuel></div>
    <div class="coord"><h2 class="coord-titre">${c.t('contact.coordonnees.adresse')}</h2><p>${k.adresse}</p></div>
    <div class="coord"><h2 class="coord-titre">${c.t('contact.coordonnees.telephone')}</h2><p><a href="tel:${k.telephoneLien}">${k.telephone}</a></p></div>
    <div class="coord"><h2 class="coord-titre">${c.t('contact.coordonnees.email')}</h2><p><span class="selection">${k.email}</span></p><h2 class="coord-titre">${c.t('contact.coordonnees.commandes')}</h2><p><span class="selection">${k.emailCommande}</span></p></div>
    <div class="coord"><h2 class="coord-titre">${c.t('contact.coordonnees.horaires')}</h2>
      <table class="horaires horaires--compact"><caption class="visuellement-cache">${c.t('contact.coordonnees.horaires')}</caption><tbody>${S.jours.map((j) => html`<tr data-horaire-jour="${j.n}"><th scope="row">${j.nom}</th><td>${S.fournil.jours.includes(j.n) ? c.t('marches.fournil.ouvert') : c.t('marches.fournil.ferme')}</td></tr>`)}</tbody></table>
    </div>
    <div class="coord"><h2 class="coord-titre">${c.t('contact.coordonnees.reseaux')}</h2><p><a href="${k.facebook}" target="_blank" rel="noopener">${c.t('commun.facebook')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p></div>
  </div>
</section>

<section class="ecrire" id="ecrire">
  <div class="conteneur duo duo--inverse duo--haut">
    <div class="duo-texte">
      <p class="surtitre" data-anime>${F('surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('contact.formulaire.titre')}</h2>
      <p data-anime>${F('texte')}</p>
      <form class="formulaire" data-formulaire data-anime novalidate>
        <div class="champ-duo"><div class="champ"><label for="c-nom">${F('nom')}</label><input id="c-nom" name="nom" required autocomplete="name"></div>
        <div class="champ"><label for="c-email">${F('email')}</label><input id="c-email" name="email" type="email" required autocomplete="email"></div></div>
        <div class="champ-duo"><div class="champ"><label for="c-tel">${F('telephone')}</label><input id="c-tel" name="telephone" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="c-sujet">${F('sujet')}</label><select id="c-sujet" name="sujet"><option>${F('s1')}</option><option>${F('s2')}</option><option>${F('s3')}</option><option>${F('s4')}</option></select></div></div>
        <div class="champ"><label for="c-msg">${F('message')}</label><textarea id="c-msg" name="message" rows="5" required></textarea></div>
        <p class="mention-donnees">${F('donnees')} ${c.t('formulaire.confidentialite')}</p>
        <p><button class="bouton" type="submit">${F('envoyer')}</button></p>
        <p data-message-envoi data-texte="${c.s('contact.formulaire.envoye')}" tabindex="-1" hidden></p>
      </form>
    </div>
    ${img(c, 'grok/faconnage', { classe: 'ecrire-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>
`;
};

/* Blocs communs aux pages de Panisfaire : images, statut du jour, semaine (fournil et marchés), appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Image du plan : texte alternatif et cadrage pris dans donnees/images.json. */
export function img(c, nom, o = {}) {
  const fiche = (c.donnees.images || {})[nom] || {};
  return c.media({
    nom, alt: o.alt ?? fiche.alt ?? '', cadrage: o.cadrage ?? fiche.cadrage ?? '50% 50%',
    cadrageMobile: o.cadrageMobile ?? (fiche.mobile && fiche.mobile.cadrage) ?? undefined,
    sizes: o.sizes ?? '(max-width: 760px) 100vw, 50vw', priorite: !!o.priorite, classe: o.classe || '',
    ratio: o.ratio, attrs: o.attrs || '',
  });
}

/* Statut du jour (fournil ou marché), calculé à l'heure de Nantes avant le premier affichage.
   Sans JavaScript : les horaires du fournil. */
export function statut(c, classe = '', infoCle = false) {
  return html`<span class="statut ${classe}" data-statut${infoCle ? brut(' data-info-cle') : ''}><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.horairesFournil')}</span></span><script>window.panisStatut&&panisStatut(document.currentScript.previousElementSibling)</script>`;
}

const PIN = '<path fill="#F8EE62" stroke="#2A1E16" stroke-width="2" fill-rule="evenodd" d="M0 0 L-14 -22 A17 17 0 1 1 14 -22 Z M0 -42 A8 8 0 1 0 .01 -42 Z"/>';

/* La semaine (v2, « la tournée ») : un curseur du lundi au dimanche ; le repère jaune voyage d'un lieu à l'autre
   sur le plan de l'Erdre. Toutes les journées sont dans la page (lisibles sans JavaScript) ; avec JavaScript, une
   seule est affichée, celle d'aujourd'hui au départ. */
export function semaine(c, { id = 'semaine', titre = 'h2' } = {}) {
  const S = c.donnees.semaine, L = S.lieux;
  const moment = (r) => (L[r.lieu].fournil ? c.s('semaine.fournilHoraires') : r.moment === 'matin' ? c.s('semaine.matin') : c.s('semaine.soir'));
  const T = titre === 'h1' ? 'h1' : 'h2';
  const titreHtml = c.tb('semaine.titre');
  const f = L.fournil;
  return html`<section class="semaine sombre" id="${id}" data-semaine data-grille="manipuler">
  <div class="conteneur semaine-grille">
    <div class="semaine-tete">
      <p class="surtitre" data-anime>${c.t('semaine.surtitre')}</p>
      ${brut(`<${T} class="titre-section" data-anime="lignes">`)}${titreHtml}${brut(`</${T}>`)}
      <p data-anime>${c.t('semaine.texte')}</p>
    </div>
    <figure class="semaine-carte" data-visuel>
      <svg viewBox="0 0 600 700" role="img" aria-labelledby="${id}-carte-titre" data-fx="trace">
        <title id="${id}-carte-titre">${c.t('semaine.carteTitre')}</title>
        <defs><g id="${id}-pin">${brut(PIN)}</g></defs>
        <g class="carte-contenu" data-effet="semaine-carte">
        <circle class="carte-cercle" cx="${f.x}" cy="${f.y}" r="150"/><circle class="carte-cercle" cx="${f.x}" cy="${f.y}" r="300"/>
        <path class="carte-loire" d="M-10 668 C 90 650 180 690 300 676 S 470 650 610 672" fill="none"/>
        <path class="carte-erdre" data-fx-trait d="M492 18 C 478 90 452 150 430 215 C 414 262 398 300 394 330 C 390 360 372 392 356 426 C 342 456 338 500 342 548 C 346 590 340 630 334 676" fill="none"/>
        <ellipse class="carte-lac" cx="404" cy="296" rx="16" ry="34" transform="rotate(18 404 296)"/>
        <text class="carte-riviere" x="448" y="176">${c.t('semaine.erdre')}</text>
        <text class="carte-riviere" x="20" y="646">${c.t('semaine.loire')}</text>
        <path class="tournee-trace" d="M${f.x} ${f.y}" fill="none" data-audit-ignorer/>
        ${Object.entries(L).map(([k, l]) => html`<g class="carte-lieu${l.fournil ? ' carte-lieu--fournil' : ''}" data-lieu="${k}" data-x="${l.x}" data-y="${l.y}" transform="translate(${l.x} ${l.y})">
          <circle class="carte-point" r="${l.fournil ? 9 : 6}" data-repere/>
        </g>`)}
        ${Object.values(L).map((l) => html`<text class="carte-nom" x="${l.lx}" y="${l.ly}" text-anchor="${l.ancre}">${l.court}</text>`)}
        <g class="tournee-repere" data-audit-ignorer transform="translate(${f.x} ${f.y})" aria-hidden="true"><g class="tournee-repere-corps" data-effet="semaine"><use href="#${id}-pin" transform="scale(1.45)"/></g></g>
        </g>
      </svg>
      <figcaption>${c.t('semaine.carteNote')}</figcaption>
    </figure>
    <div class="semaine-controles">
      <label class="curseur-libelle" for="${id}-curseur">${c.t('semaine.curseur')}</label>
      <input class="tournee-curseur" id="${id}-curseur" type="range" min="0" max="${S.jours.length - 1}" step="1" value="0" aria-valuetext="${S.jours[0].nom}">
      <div class="semaine-jours" role="group" aria-label="${c.s('semaine.jours')}">
        ${S.jours.map((j) => html`<button type="button" class="jour${j.rdv.length ? '' : ' jour--vide'}" data-jour-bouton="${j.n}" aria-pressed="false" aria-controls="${id}-jour-${j.n}"><span class="jour-court" aria-hidden="true">${j.court}</span><span class="visuellement-cache">${j.nom}</span><span class="jour-aujourdhui" aria-hidden="true">${c.t('semaine.aujourdhui')}</span></button>`)}
      </div>
    </div>
    <div class="semaine-panneaux">
      ${S.jours.map((j) => html`<div class="semaine-jour" id="${id}-jour-${j.n}" data-jour="${j.n}" data-nom="${j.nom}" data-lieux="${j.rdv.map((r) => r.lieu).join(' ')}">
        <h3 class="jour-titre">${j.nom}</h3>
        ${j.rdv.length ? html`<ul class="rdv-liste">${j.rdv.map((r) => html`<li class="rdv${L[r.lieu].fournil ? ' rdv--fournil' : ''}">
          <span class="rdv-moment">${moment(r)}</span>
          <span class="rdv-lieu"><strong>${L[r.lieu].nom}</strong><span>${L[r.lieu].adresse ? L[r.lieu].adresse + ', ' : ''}${L[r.lieu].ville}</span></span>
          ${L[r.lieu].cagette ? html`<a class="rdv-commande" href="${L[r.lieu].cagette}" target="_blank" rel="noopener">${c.t('semaine.commander')}<span class="visuellement-cache"> : ${L[r.lieu].nom} ${c.t('commun.nouvelOnglet')}</span></a>` : ''}
        </li>`)}</ul>` : html`<p class="rdv-aucun">${c.t('semaine.aucun')}</p>`}
      </div>`)}
    </div>
  </div>
</section>`;
}

/* Les boutiques Cagette : une par lieu de retrait. */
export function boutiques(c) {
  const L = c.donnees.semaine.lieux;
  return html`<ul class="boutiques" data-anime="cascade">${Object.values(L).filter((l) => l.cagette).map((l) => html`<li>
    <a class="boutique" href="${l.cagette}" target="_blank" rel="noopener">
      <img src="/assets/images/repere.svg" alt="" width="24" height="32">
      <span><strong>${l.nom}</strong><span>${l.adresse ? l.adresse + ', ' : ''}${l.ville}</span></span>
      <span class="boutique-fleche" aria-hidden="true">↗</span><span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span>
    </a></li>`)}</ul>`;
}

/* Appel final de chaque page : une photo ronde qui se redresse au défilement (« sourire » sur l'accueil). */
export function appelFinal(c, { titre, texte, boutons, image, effet = 'sourire', avecStatut = false, id = 'fin' }) {
  return html`<section class="appel" id="${id}">
  <div class="conteneur appel-grille">
    <div class="appel-rond" data-effet="${effet}">${img(c, image, { classe: 'appel-media', sizes: '(max-width: 760px) 70vw, 34vw' })}</div>
    <div class="appel-texte">
      <h2 class="titre-section" data-anime="lignes">${titre}</h2>
      <p data-anime>${texte}</p>
      ${avecStatut ? html`<p class="appel-statut" data-anime>${statut(c)}</p>` : ''}
      <p class="actions" data-anime>${boutons}</p>
    </div>
  </div>
</section>`;
}

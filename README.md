# Panisfaire — maquette v1

Maquette du futur site de Panisfaire, boulangerie artisanale biologique et locale à Grandchamp-des-Fontaines.
Direction « Le repère du pain » : farine et seigle, jaune du logo, Fraunces et Instrument Sans.

- En ligne : https://panisfaire-maquette.vercel.app
- Pages : accueil, Nos pains, Marchés et commande, Le fournil, Professionnels, Contact, 404.
- Site statique (HTML, CSS, JavaScript), généré par `node outils/generer.mjs` à partir de `donnees/` et `source/`. Ne jamais modifier les `.html` à la main.

## Fiche à remplir par le client

À compléter avant la mise en ligne définitive :

| Information | Où | État |
|---|---|---|
| Mentions légales (éditeur, SIRET, directeur de publication) | pied de page de toutes les pages | à compléter |
| Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 1er décembre 2026 dans les conditions publiées par Vercel) | mentions légales | à compléter |
| Politique de confidentialité | pied de page, formulaires Contact et Professionnels | à compléter |
| Crédits des illustrations générées (11 images, mention « Illustration générée » sur chacune) | mentions légales | à compléter |
| Assurances professionnelles, numéro de certification bio complet | mentions légales | à compléter |

Retiré ou remplacé faute d'information :

| Information manquante | Page | Ce qui s'affiche à la place |
|---|---|---|
| Prix et poids des pains | Nos pains | rien : le catalogue montre ingrédients et usages ; les prix sont sur la boutique Cagette |
| Tableau des allergènes pain par pain (PDF illisible en texte) | Nos pains | « disponible au fournil et sur demande » et la mention des traces possibles |
| Heures précises des marchés | Accueil, Marchés | « le matin », « le soir » |
| Jours fériés et congés | toutes les pages (statut du jour) | un jour férié, aucun horaire n'est affiché : « appelez le fournil » |
| Composition de la boule de campagne nature | Nos pains | « détail des ingrédients au fournil » |
| Vidéo de présentation (« Lire la vidéo » ne mène à rien sur le site actuel) | — | non reprise |
| Restaurants partenaires (« Bientôt » sur le site actuel) | Professionnels | non repris |

## Points à vérifier avec le client

- Le site actuel dit « sans levures ajoutées », mais la brioche, le pain brioché et le riz-sarrasin contiennent de la levure fraîche : la maquette le dit (page Le fournil).
- Allégations santé du site actuel (indice glycémique, digestion, micronutriments, « faiblement en gluten », « naturellement sans gluten » avec des traces possibles) : non reprises, car elles relèvent des règlements européens 1924/2006 et 828/2014. Le riz-sarrasin est présenté « sans farine de blé ».
- Biscuits seigle-choco : le chocolat n'apparaît pas dans la liste d'ingrédients du site ; la photo utilisée est celle des « biscuits » du site, à confirmer.
- Le tableau des allergènes (PDF d'avril 2026) liste d'autres recettes (olives, tomates, cacao, coco, pizza, buns…) absentes de la page Produits : gamme à confirmer.
- Orthographes à harmoniser : Grandchamp / Grandchamps, Cagette / Caget.net.
- Horaires : « fermé le jeudi et le samedi » ; la maquette affiche le fournil ouvert lundi, mardi, mercredi et vendredi de 16 h 30 à 19 h.

## Ce qui est simulé

- Formulaires Contact et Professionnels : rien n'est envoyé, un message le dit.
- La commande en ligne mène aux vraies boutiques Cagette du client (fournil, Bouchaud, Petit-Chantilly, Saint-Joseph-de-Porterie), dans un nouvel onglet.
- Le statut du jour (« Fournil ouvert jusqu'à 19 h », « Ce matin au marché de… ») est calculé à l'heure de Nantes à partir des horaires publiés.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), la mention « Maquette de démonstration » du pied de page, les formulaires simulés (les brancher), les mentions « à compléter » (les remplacer).
- Garder : la mention « Illustration générée » sur chaque image créée par IA.

## Images

- Photos du client : site actuel, étalonnage chaud léger commun (`recu/etalonne/`).
- Illustrations générées (Grok) : champ, farine, levain, façonnage, sel, passe de cuisine, épicerie, 404, et deux versions portrait pour les ouvertures sur téléphone.
- Pipeline : `plan-images.json` → `node _biblio/images/produire.mjs plan-images.json` → `assets/images/` et `donnees/images.json`.

# Rapport d’audit

Projet : `panisfaire-maquette` · 01/12/2026 17:34:40 · 20 min · 7 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/pains,/marches,/fournil,/professionnels,/contact,/404

## Résumé

- Statut : **62 échec(s)**
- Passe : `20261201-161453-rapide-cible` · version ?v=1
- Échecs : **62**
- À regarder : **49**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (42), films d’ouverture (12), films de transition (12), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (6), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (15), souris immobile (8), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 6 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (6)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `fournil.html` — fichier introuvable : /assets/partage/fournil-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `marches.html` — fichier introuvable : /assets/partage/marches-fr.jpg
- **image de partage** — `pains.html` — fichier introuvable : /assets/partage/pains-fr.jpg
- **image de partage** — `professionnels.html` — fichier introuvable : /assets/partage/professionnels-fr.jpg

### premier écran : information clé hors de l’écran (7)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte.conteneur:nth-of-type(2) > p.hero-statut:nth-of-type(4) > span.statut.statut--clair « Fournil ouvert jusqu’à 19 h » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte.conteneur:nth-of-type(2) > p.hero-statut:nth-of-type(4) > span.statut.statut--clair « Fournil ouvert lundi, mardi, mercredi et vendredi, » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.tete-grille > div.tete-texte:nth-of-type(1) > p.tete-info:nth-of-type(3) « Fournil ouvert lundi, mardi, mercredi et vendredi, » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/contact` — div.conteneur.tete-grille > div.tete-texte > p:nth-of-type(4) > span.statut.statut--ouvert « Fournil ouvert jusqu’à 19 h » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/fournil` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.tete-info:nth-of-type(4) « Certifié bio · Circuit court et territoire durable » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/pains` — section#debut > div.conteneur.tete-grille > div.tete-texte:nth-of-type(1) > p.tete-info:nth-of-type(4) « Farines bio d’ici · levain maison · sel de Guérand » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/professionnels` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.tete-info:nth-of-type(4) « Certifié Agriculture Biologique · Circuit court » _(844×390 normal)_

### texte sous 12 px (2)

- **texte sous 12 px** — `/` — div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour.est-aujourdhui:nth-of-type(2) > span.jour-aujourdhui:nth-of-type(3) « Aujourd’hui » — 10.6 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **texte sous 12 px** — `/marches` — div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour.est-aujourdhui:nth-of-type(2) > span.jour-aujourdhui:nth-of-type(3) « Aujourd’hui » — 10.6 px _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl)_

### titres dans l’ordre (2)

- **titres dans l’ordre** — `/` — div.conteneur > ul.trois.fx-fini > li.trois-item.trois-item--levain:nth-of-type(1) > h3 « Le levain naturel » — h1 suivi de h3 _(1366×768 normal, 390×844 normal)_
- **titres dans l’ordre** — `/` — div.conteneur > ul.trois > li.trois-item.trois-item--levain:nth-of-type(1) > h3 « Le levain naturel » — h1 suivi de h3 _(390×844 sansJs)_

### élément recouvert (14)

- **élément recouvert** — `/` — figure.semaine-carte > svg > g.carte-lieu.carte-lieu--fournil:nth-of-type(1) > circle.carte-point — par g.carte-lieu.carte-lieu--fournil:nth-of-type(1) > g.carte-pin > g.carte-pin-chute > use _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — figure.semaine-carte > svg > g.carte-lieu.actif:nth-of-type(2) > circle.carte-point — par g.carte-lieu.actif:nth-of-type(2) > g.carte-pin > g.carte-pin-chute > use _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — figure.semaine-carte > svg > g.carte-lieu.actif:nth-of-type(3) > circle.carte-point — par g.carte-lieu.actif:nth-of-type(3) > g.carte-pin > g.carte-pin-chute > use _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — figure.semaine-carte > svg > g.carte-lieu:nth-of-type(4) > circle.carte-point — par g.carte-lieu:nth-of-type(4) > g.carte-pin > g.carte-pin-chute > use _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — figure.semaine-carte > svg > g.carte-lieu:nth-of-type(5) > circle.carte-point — par g.carte-lieu:nth-of-type(5) > g.carte-pin > g.carte-pin-chute > use _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — figure.semaine-carte > svg > g.carte-lieu:nth-of-type(6) > circle.carte-point — par g.carte-lieu:nth-of-type(6) > g.carte-pin > g.carte-pin-chute > use _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — figure.semaine-carte > svg > g.carte-lieu:nth-of-type(7) > circle.carte-point — par g.carte-lieu:nth-of-type(7) > g.carte-pin > g.carte-pin-chute > use _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/marches` — figure.semaine-carte > svg > g.carte-lieu.carte-lieu--fournil:nth-of-type(1) > circle.carte-point — par g.carte-lieu.carte-lieu--fournil:nth-of-type(1) > g.carte-pin > g.carte-pin-chute > use _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/marches` — figure.semaine-carte > svg > g.carte-lieu.actif:nth-of-type(2) > circle.carte-point — par g.carte-lieu.actif:nth-of-type(2) > g.carte-pin > g.carte-pin-chute > use _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/marches` — figure.semaine-carte > svg > g.carte-lieu.actif:nth-of-type(3) > circle.carte-point — par g.carte-lieu.actif:nth-of-type(3) > g.carte-pin > g.carte-pin-chute > use _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/marches` — figure.semaine-carte > svg > g.carte-lieu:nth-of-type(4) > circle.carte-point — par g.carte-lieu:nth-of-type(4) > g.carte-pin > g.carte-pin-chute > use _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/marches` — figure.semaine-carte > svg > g.carte-lieu:nth-of-type(5) > circle.carte-point — par g.carte-lieu:nth-of-type(5) > g.carte-pin > g.carte-pin-chute > use _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/marches` — figure.semaine-carte > svg > g.carte-lieu:nth-of-type(6) > circle.carte-point — par g.carte-lieu:nth-of-type(6) > g.carte-pin > g.carte-pin-chute > use _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/marches` — figure.semaine-carte > svg > g.carte-lieu:nth-of-type(7) > circle.carte-point — par g.carte-lieu:nth-of-type(7) > g.carte-pin > g.carte-pin-chute > use _(390×844 normal, 1366×768 normal)_

### zone tactile sous 44 px (2)

- **zone tactile sous 44 px** — `/contact` — div.conteneur.coordonnees-grille > div.coord:nth-of-type(3) > p > a « 02 40 77 65 32 » — 107 × 20 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — div.conteneur.coordonnees-grille > div.coord:nth-of-type(6) > p > a « Panisfaire sur Facebook (nouvel onglet) » — 175 × 20 px _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### contraste insuffisant (2)

- **contraste insuffisant** — `/contact` — table.horaires.horaires--compact > tbody > tr.aujourdhui:nth-of-type(2) > th « Mardi » — 2.51:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl)_
- **contraste insuffisant** — `/contact` — table.horaires.horaires--compact > tbody > tr.aujourdhui:nth-of-type(2) > td « 16 h 30 – 19 h » — 2.51:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl)_

### photo faible affichée en grand (2)

- **photo faible affichée en grand** — `/contact` — div.conteneur.duo > figure.media.ecrire-media > picture > img « Mains qui versent l'eau dans la fontaine de farine » — mains-farine (3/5, faible, 39 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/contact` — div.conteneur.duo > figure.media.ecrire-media > picture > img « Mains qui versent l'eau dans la fontaine de farine » — mains-farine (3/5, faible, 52 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/contact` — form.formulaire > div.champ-duo:nth-of-type(2) > div.champ:nth-of-type(1) > label « Téléphone (facultatif) » — avec form.formulaire > div.champ-duo:nth-of-type(2) > div.champ:nth-of-type(2) > label « Sujet » _(844×390 normal)_

### contraste sur image (14)

- **contraste sur image** — `/contact` — div.conteneur.tete-grille > figure.itineraire > svg > text.carte-nom.carte-nom--fort:nth-of-type(2) — 1.39:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/contact` — div.conteneur.tete-grille > figure.itineraire > svg > text.carte-nom:nth-of-type(3) — 1.32:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/contact` — div.conteneur.tete-grille > figure.itineraire > svg > text.carte-nom.carte-nom--fort:nth-of-type(1) — 1.13:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_
- **contraste sur image** — `/contact` — div.conteneur.tete-grille > figure.itineraire > svg > text.carte-nom.carte-nom--fort:nth-of-type(2) — 1.00:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_
- **contraste sur image** — `/contact` — div.conteneur.tete-grille > figure.itineraire > svg > text.carte-nom:nth-of-type(3) — 1.00:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_
- **contraste sur image** — `/fournil` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « LE FOURNIL PANISFAIRE » — 2.34:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/fournil` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > h1.tete-titre.tete-titre--geant « Grandeur Nature » — 1.92:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/fournil` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > h1.tete-titre.tete-titre--geant > em « Nature » — 2.41:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/fournil` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.tete-info:nth-of-type(4) « Certifié bio · Circuit court et territoire durable » — 4.16:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/professionnels` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « PROFESSIONNELS » — 3.22:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/professionnels` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > h1.tete-titre « Du bon pain pour vos tables » — 2.19:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/professionnels` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > h1.tete-titre > em « pour vos tables » — 1.83:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/professionnels` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.masque-ecran-bas:nth-of-type(2) « Restaurants engagés, restauration collective, comi » — 2.85:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/professionnels` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.tete-info:nth-of-type(4) « Certifié Agriculture Biologique · Circuit court » — 4.06:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/contact` — .aujourdhui > th ; .aujourdhui > td — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### texte coupé (2)

- **texte coupé** — `/fournil` — section#debut > div.tete-fond:nth-of-type(1) > figure.media.tete-fond-media > figcaption.mention-ia « Illustration générée » — coupé par section#debut « Illustration générée LE FOURNIL PANISFAIRE Grandeu » _(844×390 normal)_
- **texte coupé** — `/professionnels` — section#debut > div.tete-fond:nth-of-type(1) > figure.media.tete-fond-media > figcaption.mention-ia « Illustration générée » — coupé par section#debut « Illustration générée PROFESSIONNELS Du bon pain po » _(844×390 normal)_

### clavier (1)

- **clavier** — `/` — a « Pains de campagne
          Ca » — le focus arrive sur un élément caché _(1366×768)_

### positions non recalculées après un changement de hauteur (6)

- **positions non recalculées après un changement de hauteur** — `/` — LunLundiAujourd’hui — décalage de 29 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/` — VenVendrediAujourd’hui — décalage de 5 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/` — SamSamediAujourd’hui — décalage de 5 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/marches` — LunLundiAujourd’hui — décalage de 29 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/marches` — VenVendrediAujourd’hui — décalage de 5 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/marches` — SamSamediAujourd’hui — décalage de 5 px _(1366×768)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `professionnels.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (33)

- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.trois.fx-fini > li.trois-item:nth-of-type(3) > figure.media.trois-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(1) > a.pain-lien > span.pain-cat « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(2) > a.pain-lien > span.pain-cat « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(3) > a.pain-lien > span.pain-cat « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(4) > a.pain-lien > span.pain-cat « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(5) > a.pain-lien > span.pain-cat « PAINS DE CARACTÈRE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(6) > a.pain-lien > span.pain-cat « PAINS DE CARACTÈRE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(7) > a.pain-lien > span.pain-cat « PAINS DE CARACTÈRE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(9) > a.pain-lien > span.pain-cat « BRIOCHE ET BISCUITS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.vitrine-piste > li.pain:nth-of-type(10) > a.pain-lien > span.pain-cat « BRIOCHE ET BISCUITS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.filiere-etapes:nth-of-type(2) > article.etape:nth-of-type(1) > figure.media.etape-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.filiere-etapes:nth-of-type(2) > article.etape:nth-of-type(2) > figure.media.etape-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.filiere-etapes:nth-of-type(2) > article.etape:nth-of-type(3) > figure.media.etape-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — div.conteneur.tete-grille > div.tete-photo:nth-of-type(2) > figure.media.tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — section#debut > div.tete-fond:nth-of-type(1) > figure.media.tete-fond-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — section#levain > div.levain-fond:nth-of-type(1) > figure.media.levain-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — ul.trois-cartes > li.carte-filiere:nth-of-type(1) > figure.media.carte-filiere-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — ul.trois-cartes > li.carte-filiere:nth-of-type(2) > figure.media.carte-filiere-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — ul.trois-cartes > li.carte-filiere:nth-of-type(3) > figure.media.carte-filiere-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — section#gestes > div.conteneur.gestes-grille > figure.media.geste:nth-of-type(3) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/pains` — li#pain-graines > p.pain-cat:nth-of-type(1) « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/pains` — li#pain-semi-complet > p.pain-cat:nth-of-type(1) « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/pains` — li#pain-brioche-huile > p.pain-cat:nth-of-type(1) « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/pains` — li#pain-noix-figues > p.pain-cat:nth-of-type(1) « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/pains` — li#pain-boule > p.pain-cat:nth-of-type(1) « PAINS DE CAMPAGNE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- … et 8 autres (rapport.json)

### section sans visuel (2)

- **section sans visuel** — `/contact` — section#coordonnees « ADRESSE 29, avenue du Général de Gaulle, 44119 Gra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/marches` — section#commander « COMMANDER EN LIGNE Réservez, puis retirez La bouti » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 80 ms (différence 57 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/pains` — à 54 ms (différence 55 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### rechargement au milieu de la page (4)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (18.0 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (6.8 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/marches` — écran différent à la même position après rechargement (8.6 %), voir comparaisons/rechargement-marches-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/professionnels` — écran différent à la même position après rechargement (6.5 %), voir comparaisons/rechargement-professionnels-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/fournil` — ul.trois-cartes — filiere-cartes : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — ul.vitrine-piste — vitrine : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 2 étape(s) notée(s), 10 min de travail pour 30 min de budget, 16 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /contact, /fournil, /marches, /pains, /professionnels.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2512 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2426 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /fournil (1366×768) : 2458 ms depuis le premier octet
- Ouverture /marches (1366×768) : 2493 ms depuis le premier octet
- Ouverture /pains (1366×768) : 2457 ms depuis le premier octet
- Ouverture /professionnels (1366×768) : 2468 ms depuis le premier octet
- Ouverture / (390×844) : 2494 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2420 ms depuis le premier octet
- Ouverture /fournil (390×844) : 2460 ms depuis le premier octet
- film de l'ouverture /fournil 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /marches (390×844) : 2463 ms depuis le premier octet
- film de l'ouverture /marches 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /pains (390×844) : 2484 ms depuis le premier octet
- Ouverture /professionnels (390×844) : 2448 ms depuis le premier octet
- bords de l’écran /fournil 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 526 images d’intro, 24 de voile et 162 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /fournil : aucune section épinglée ou plein écran.
- Tient dans l'écran /marches : aucune section épinglée ou plein écran.
- Tient dans l'écran /pains : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 422, tâche la plus longue 51 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 181, tâche la plus longue 0 ms
- Fluidité /fournil 1366×768 (molette) : 0 % d'images lentes sur 331, tâche la plus longue 0 ms
- Fluidité /marches 1366×768 (molette) : 0 % d'images lentes sur 288, tâche la plus longue 0 ms
- Fluidité /pains 1366×768 (molette) : 0 % d'images lentes sur 330, tâche la plus longue 0 ms
- Fluidité /professionnels 1366×768 (molette) : 0 % d'images lentes sur 230, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1409, tâche la plus longue 0 ms
- Fluidité /fournil 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /marches 390×844 (doigt) : 0 % d'images lentes sur 1354, tâche la plus longue 0 ms
- Fluidité /pains 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /professionnels 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Vitesse / : 1.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /fournil : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /marches : 0.78 s de calcul au chargement (téléphone ralenti).
- Vitesse /pains : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /professionnels : 0.56 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours
```

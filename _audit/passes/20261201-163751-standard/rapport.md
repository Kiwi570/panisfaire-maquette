# Rapport d’audit

Projet : `panisfaire-maquette` · 01/12/2026 17:59:25 · 22 min · 7 page(s) · audit standard

## Résumé

- Statut : **21 échec(s)**
- Passe : `20261201-163751-standard` · version ?v=1
- Échecs : **21**
- À regarder : **27**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (4), mesures (77), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (6), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (15), souris immobile (8), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil et 1 autre(s) page(s) |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 6 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161453-rapide-cible | rapide | /,/pains,/marches,/fournil,/professionnels,/contact,/404 | toutes | 62 | 49 | 1 | échecs |
| **20261201-163751-standard** (celle-ci) | standard | toutes | toutes | 21 | 27 | 1 | échecs |

## Échecs

### zone tactile sous 44 px (14)

- **zone tactile sous 44 px** — `/` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour:nth-of-type(1) « Lun Lundi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour.est-aujourdhui:nth-of-type(2) « Mar Mardi Aujourd’hui » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour:nth-of-type(3) « Mer Mercredi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour.jour--vide:nth-of-type(4) « Jeu Jeudi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour:nth-of-type(5) « Ven Vendredi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour:nth-of-type(6) « Sam Samedi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour.jour--vide:nth-of-type(7) « Dim Dimanche » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/marches` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour:nth-of-type(1) « Lun Lundi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/marches` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour.est-aujourdhui:nth-of-type(2) « Mar Mardi Aujourd’hui » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/marches` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour:nth-of-type(3) « Mer Mercredi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/marches` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour.jour--vide:nth-of-type(4) « Jeu Jeudi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/marches` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour:nth-of-type(5) « Ven Vendredi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/marches` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour:nth-of-type(6) « Sam Samedi » — 36 × 48 px _(320×568 normal)_
- **zone tactile sous 44 px** — `/marches` — div.conteneur.semaine-grille > div.semaine-texte > div.semaine-jours.fx-fini:nth-of-type(1) > button.jour.jour--vide:nth-of-type(7) « Dim Dimanche » — 36 × 48 px _(320×568 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/fournil` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.tete-info:nth-of-type(4) « Certifié bio · Circuit court et territoire durable » _(320×568 normal, 844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/professionnels` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.tete-info:nth-of-type(4) « Certifié Agriculture Biologique · Circuit court » _(320×568 normal, 844×390 normal, 320×568 sansJs)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/fournil` — section#debut > div.tete-fond:nth-of-type(1) > figure.media.tete-fond-media > figcaption.mention-ia « Illustration générée » — avec section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > h1.tete-titre.tete-titre--geant « Grandeur Nature » _(320×568 normal)_
- **textes qui se chevauchent** — `/fournil` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « LE FOURNIL PANISFAIRE » — avec section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > h1.tete-titre.tete-titre--geant « Grandeur Nature » _(1920×1080 normal)_

### contraste sur image (1)

- **contraste sur image** — `/fournil` — section#debut > div.conteneur.tete-plein-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « LE FOURNIL PANISFAIRE » — 3.73:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### positions non recalculées après un changement de hauteur (2)

- **positions non recalculées après un changement de hauteur** — `/` — LunLundiAujourd’hui — décalage de 26 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/marches` — LunLundiAujourd’hui — décalage de 26 px _(1366×768)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `professionnels.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (16)

- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.trois.fx-fini > li.trois-item:nth-of-type(3) > figure.media.trois-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.filiere-etapes:nth-of-type(2) > article.etape:nth-of-type(1) > figure.media.etape-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.filiere-etapes:nth-of-type(2) > article.etape:nth-of-type(2) > figure.media.etape-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.filiere-etapes:nth-of-type(2) > article.etape:nth-of-type(3) > figure.media.etape-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.trois > li.trois-item:nth-of-type(3) > figure.media.trois-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — div.conteneur.tete-grille > div.tete-photo:nth-of-type(2) > figure.media.tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#ecrire > div.conteneur.duo > figure.media.ecrire-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — section#debut > div.tete-fond:nth-of-type(1) > figure.media.tete-fond-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — section#levain > div.levain-fond:nth-of-type(1) > figure.media.levain-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — ul.trois-cartes > li.carte-filiere:nth-of-type(1) > figure.media.carte-filiere-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — ul.trois-cartes > li.carte-filiere:nth-of-type(2) > figure.media.carte-filiere-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — ul.trois-cartes > li.carte-filiere:nth-of-type(3) > figure.media.carte-filiere-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/fournil` — section#gestes > div.conteneur.gestes-grille > figure.media.geste:nth-of-type(3) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/pains` — section#epicerie > div.conteneur.duo > figure.media.epicerie-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/pains` — section#allergenes > div.conteneur.duo > figure.media.allergenes-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/professionnels` — section#debut > div.tete-fond:nth-of-type(1) > figure.media.tete-fond-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### section sans visuel (2)

- **section sans visuel** — `/contact` — section#coordonnees « ADRESSE 29, avenue du Général de Gaulle, 44119 Gra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/marches` — section#commander « COMMANDER EN LIGNE Réservez, puis retirez La bouti » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/pains` — à 72 ms (différence 48 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/professionnels` — écran différent à la même position après rechargement (6.5 %), voir comparaisons/rechargement-professionnels-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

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
- Audit standard : étapes lourdes sur /, /contact, /fournil, /marches, /pains, /professionnels.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2533 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2429 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /fournil (1366×768) : 2492 ms depuis le premier octet
- Ouverture /marches (1366×768) : 2491 ms depuis le premier octet
- Ouverture /pains (1366×768) : 2454 ms depuis le premier octet
- Ouverture /professionnels (1366×768) : 2460 ms depuis le premier octet
- film de l'ouverture /professionnels 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2459 ms depuis le premier octet
- Ouverture /contact (390×844) : 2431 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /fournil (390×844) : 2477 ms depuis le premier octet
- Ouverture /marches (390×844) : 2488 ms depuis le premier octet
- film de l'ouverture /marches 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /pains (390×844) : 2449 ms depuis le premier octet
- Ouverture /professionnels (390×844) : 2432 ms depuis le premier octet
- bords de l’écran /pains 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 582 images d’intro, 33 de voile et 183 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /fournil : aucune section épinglée ou plein écran.
- Tient dans l'écran /marches : aucune section épinglée ou plein écran.
- Tient dans l'écran /pains : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 430, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 183, tâche la plus longue 0 ms
- Fluidité /fournil 1366×768 (molette) : 0 % d'images lentes sur 341, tâche la plus longue 0 ms
- Fluidité /marches 1366×768 (molette) : 0 % d'images lentes sur 284, tâche la plus longue 0 ms
- Fluidité /pains 1366×768 (molette) : 0 % d'images lentes sur 338, tâche la plus longue 0 ms
- Fluidité /professionnels 1366×768 (molette) : 0 % d'images lentes sur 238, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1436, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1423, tâche la plus longue 0 ms
- Fluidité /fournil 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /marches 390×844 (doigt) : 0 % d'images lentes sur 1375, tâche la plus longue 0 ms
- Fluidité /pains 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /professionnels 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.92 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /fournil : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /marches : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /pains : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /professionnels : 0.56 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/fournil,/marches,/professionnels --seulement=fichiers,mesures,parcours
```

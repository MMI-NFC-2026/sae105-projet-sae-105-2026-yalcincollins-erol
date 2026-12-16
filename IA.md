# Journal de l’IA

Une entrée chaque fois que tu te sers d’une IA : la date et l’étape, l’outil, ta demande, ce que tu as gardé, modifié ou rejeté, et ce que tu as appris. Si tu n’as utilisé aucune IA, écris-le.

## Le journal

### Aide-mémoire provisoire du 15 décembre 2026 — rédigé par Codex (OpenAI)

Demandes à reprendre à la main dans le journal, dans l’ordre des échanges.

- **Maquette et consignes** — Examiner la maquette Figma bilingue et le sujet, puis proposer une direction graphique inspirée de Cyberpunk pour un site optimisé pour l’iPhone 15.
- **Intégration** — Réaliser le site entier en HTML, CSS et JavaScript à partir de la maquette, avec les deux langues, et faire les commits locaux par étape. Conserver les intitulés des projets 05 et 06 et laisser la mise en ligne à l’étudiant.
- **Navigation** — Reprendre le cadre angulaire de la capture pour les menus et les carrousels, avec des commandes utilisables au doigt.
- **Identité visuelle** — Remplacer le logo CYBER par le PNG Songbird sur toutes les pages, appliquer le vert `#71FF35` aux `///` et aux traits de navigation, puis affiner les titres et les textes en suivant la dernière capture. Ajouter ce rappel au journal.
- **Essai en rouge** — Remplacer le logo vert par le fichier `bird.png` et tester la couleur `#E80000` sur les accents, les textes et les boutons de toutes les pages.
- **Transitions** — Reprendre le trait cranté de la capture en rouge pour séparer les couvertures du contenu et marquer le début des pieds de page.
- **Dégradé et couleurs du texte** — Ajouter un fond rouge presque noir à gauche des couvertures, fondu vers la photo à droite. Remettre en blanc les textes sur fond rouge, le menu et les commandes du carrousel. Garder les cinq cartes d’articles en rouge, flèches comprises.
- **Dégradé noir** — Remplacer le rouge sombre des couvertures par du noir pur `#000000` en conservant le fondu vers la photo.
- **Cartes d’articles** — Passer une partie du texte en blanc en gardant le rouge dominant. L’IA a proposé de mettre les résumés en blanc et a modifié la règle CSS commune aux deux langues.
- **Rubriques des cartes** — Passer les numéros et les catégories comme « 01 / DÉFINITION » en blanc. L’IA a conservé les trois barres rouges.
- **Pieds de page** — Appliquer le fond rouge du séparateur à tout le pied de page et passer son logo en noir sur toutes les pages. L’IA a modifié la feuille de style commune aux deux langues.
- **Circuit imprimé** — Remplacer le séparateur cranté par un circuit horizontal inspiré de l’image fournie. L’IA a dessiné le motif en SVG et adapté ses branches à la largeur de l’écran.
- **Circuits animés et accueil** — Adapter les trois motifs fournis pour l’accueil, les articles et les pieds de page. Faire varier la luminosité et l’épaisseur des pistes, y compris sur le séparateur, et le rendre visible dès l’ouverture. Centrer le logo de l’accueil, supprimer « Dossier critique / 01 », afficher « Dossier d’analyse » et corriger le trait à droite de la couverture de Neuromancer. Codex a modifié les fichiers SVG, HTML, CSS et JavaScript et effectué les commits locaux.

- **Carte 02** — Replacer visuellement « 02 / Réalité actuelle » sur sa photo. Codex a recadré la voiture en CSS et adapté le dégradé de cette carte dans les deux langues.
- **Animations et libellés** — Renforcer légèrement les animations et remplacer « Dossier critique / 01 » par « Dossier d’analyse » sur les autres pages. Codex a augmenté l’épaisseur et la luminosité maximales des pistes sans changer leur vitesse, puis harmonisé les en-têtes et les pieds de page en français et en anglais.
- **Motif de la couverture** — Déplacer le circuit rouge derrière le titre de l’accueil vers le coin inférieur gauche. Codex a ajusté sa taille et l’espace sous les commandes du carrousel en CSS.
- **Logo Songbird** — Ajouter une ouverture dans une lettre de BIRD. Codex a prolongé la fente du B jusqu’à la boucle supérieure avec la propriété CSS `clip-path`.
- **Circuits de l’accueil** — Doubler la taille du circuit sous le carrousel et en ajouter un à droite, tourné de 180°. Codex a aussi ajusté l’espace sous les commandes pour dégager le titre.
- **Retour au logo d’origine** — Annuler uniquement la découpe du B. Codex a retiré le `clip-path` du logo et conservé le fichier d’origine.
- **Séparateur horizontal** — Rétablir la bordure rouge entre le carrousel et l’introduction. Le premier essai de Codex utilisait une image SVG avec trois lignes de secours. La capture montrait uniquement ces lignes.
- **Forme du circuit** — Retrouver les pistes en angle et les pastilles du modèle. Codex a intégré le tracé SVG dans le HTML des 16 pages et vérifié son affichage même quand les images externes sont bloquées.
- **Position des circuits de l’accueil** — Descendre les deux circuits pour dégager le texte et placer celui de droite légèrement plus bas. Codex a ajusté les espacements en CSS et vérifié les deux versions de l’accueil sur 19 formats d’écran.
- **Circuits du carrousel** — Doubler à nouveau les deux motifs, les rendre plus transparents que le séparateur et les afficher sur Dossier, Cinéma et Roman. Codex les a placés sur le carrousel commun avec une opacité de 40 % et a resserré la mise en page sur téléphone pour garder le séparateur visible au format iPhone 15.
- **Modèle 3D** — Réduire les circuits et placer entre eux le laptop en rotation fourni dans `cyberpunk_laptop.zip`. Codex a optimisé le modèle de Vivien Deroche, préparé ses rendus et intégré les crédits dans les deux langues.

### Aide-mémoire provisoire du 16 décembre 2026 — rédigé par Codex (OpenAI)

- **Rotation et lien du laptop** — Supprimer l’ombre rouge, faire tourner le laptop et le rendre cliquable vers la page sur le taoïsme d’eDepot. Codex a intégré la rotation avec Three.js, une animation de secours pour l’ouverture locale et une image fixe si la réduction des animations est activée.
- **Transition du pied de page** — Faire commencer le fond rouge au milieu du séparateur. Codex a découpé le circuit en CSS et vérifié la jonction sur les 16 pages.
- **Entrée secrète du menu mobile** — Ajouter sous Contact un lien sur fond de texte Zalgo qui défile vers le bas. Codex a animé un motif SVG en CSS et préparé les liens vers `fr/secret.html` et `en/secret.html`. La création de la page secrète est laissée à l’étudiant.
- **Libellé du lien secret** — Retirer le texte visible sur cette entrée. Codex a conservé le fond animé, la flèche à droite et un nom accessible aux lecteurs d’écran.
- **Taille du lien secret** — Donner à cette entrée les mêmes dimensions que les autres lignes du menu et aligner la flèche sur celle de Contact.
- **Comparaison avec Contact** — Le lien secret semblait encore plus grand. Codex a mesuré les deux lignes, harmonisé leurs bordures et centré le motif Zalgo sur une bande de 24 px sans réduire la zone cliquable.
- **Pilules et page secrète** — Mettre les deux pilules de `Capsules (1).glb` à la place du laptop sur l’accueil et déplacer le laptop seul, avec son lien eDepot, sur la page secrète. Codex a allégé le modèle, animé les deux pilules entre les circuits et créé les pages secrètes en français et en anglais.
- **Contour du laptop** — Enlever la silhouette rouge visible autour du laptop. Codex a remplacé les deux lumières rouges par un éclairage plus neutre dans la scène 3D et régénéré les aperçus fixe et animé.
- **Choix de la langue** — Regrouper les boutons anglais et français dans un menu déroulant à côté du menu de navigation. Codex a ajouté un bouton qui affiche la langue actuelle et mène à la version correspondante de chaque page.
- **Taille du laptop** — Réduire la taille du laptop sur les pages secrètes. Codex a diminué sa largeur d’environ un quart et conservé son centrage sur mobile et sur ordinateur.
- **Pieds de page** — Ajouter des motifs de circuits, réduire la police et retirer la mention du laptop des pieds de page. Codex a resserré les espacements et déplacé l’attribution du modèle dans « À propos du projet ».
- **Bloc des crédits** — Ajouter un circuit à droite des crédits dans le pied de page. Codex a placé un motif de puce en arrière-plan.
- **Emplacement du circuit** — Suite à la capture de la section « À l’écran. Sur la page. », Codex a retiré le circuit du bloc des crédits et l’a placé en haut à droite du titre de cette section sur les deux accueils.

- **Emblème rouge** — Remplacer les pilules par le symbole en rotation de la vidéo fournie et ajouter un halo dégradé autour de ses arêtes. Codex a créé une animation WebP à partir de la vidéo et une version fixe pour les visiteurs qui réduisent les animations.

- **Photo d’accueil sur mobile** — Décaler légèrement le personnage vers la droite. Codex a ajusté le cadrage horizontal avec `object-position` sur la première diapositive.

- **Circuit de la section des œuvres** — Étendre le circuit vers la gauche jusque derrière le titre « À l’écran. Sur la page. » et diminuer son opacité. Codex a modifié les dimensions du motif et son opacité en CSS.

- **Recadrage du circuit** — Repositionner les pistes près de la fin du titre en gardant leurs proportions. Codex a remplacé la compression verticale du motif par un recadrage avec `background-size: cover` et `background-position`.

- **Photo d’accueil sur mobile** — Décaler encore le personnage pour sortir du cadre le bras situé à droite de l’image. Codex a réglé la position horizontale à 65 % et vérifié le résultat sur plusieurs largeurs de téléphone.

- **Détail du circuit** — Retirer uniquement le point rond près de « Sur la page. ». Codex a masqué ce cercle sur le motif de la section des œuvres.

- **Dégradé sous le titre** — Prolonger le circuit derrière les lettres et assombrir la partie qui croise le texte. Codex a superposé un dégradé noir au motif et vérifié la lisibilité en français et en anglais.

- **Circuit en angle** — Remplacer les pistes près de « À l’écran. Sur la page. » par une variante du circuit du pied de page. Codex a disposé deux puces et leurs pistes en triangle dans l’angle supérieur droit.

- **Ajustement du circuit horizontal** — Revenir au motif horizontal puis avancer légèrement les pistes sous le titre. Codex a agrandi le fond du circuit en conservant ses proportions et prolongé le dégradé noir sous les lettres.

- **Circuit triangulaire du pied de page** — Placer le motif à deux puces dans le coin supérieur droit du fond rouge, à côté du logo sur mobile. Codex a repris le dessin triangulaire et vérifié son emplacement sur les 16 pages avec un pied de page.

- **Icône des articles** — Ajouter en haut à droite de chaque article une petite version de l’emblème rouge qui tourne sur l’accueil. Codex a aligné l’animation sur le numéro et la rubrique en CSS et prévu une image fixe quand la réduction des animations est activée.

- **Défilement du lien secret** — Retirer l’effet glitch et garder uniquement le texte qui descend. Codex a simplifié les caractères du motif et supprimé les saccades latérales pour obtenir un défilement vertical régulier.

- **Épaisseur des pistes** — Affiner le trait trop épais près de « Sur la page. ». Codex a fixé la largeur des pistes de cette section et conservé les variations de luminosité pendant l’animation.

- **Libellé du dossier** — Remplacer le libellé du site par « Dossier critique ». Codex a mis à jour les en-têtes, les accueils et les pieds de page, avec « Critical report » en anglais.

- **Texte Zalgo du lien secret** — Remplacer le défilement vertical par des caractères Zalgo qui se renouvellent dans des zones sombres. Codex a créé six groupes de caractères qui s’effacent à des moments différents en CSS. JavaScript génère de nouveaux caractères quand chaque groupe devient invisible.

- **Placement de l’emblème des articles** — Inverser le numéro de rubrique et l’icône pour que le rouge ressorte sur la partie sombre des images. Codex a placé l’emblème animé à gauche et le libellé à droite avec une ombre sous le texte sur les dix pages d’article.

- **Portrait de la page d’accueil** — Remplacer la photo de Night City par le portrait fourni et reporter dans les notes la précision sur sa création dans Photoshop. Codex a intégré le fichier original sur les deux accueils et réglé son cadrage en CSS.

- **Chiffres du lien secret** — Remplacer le Zalgo par les petits chiffres rouges de la vidéo, au ralenti et sans zoom. Codex a créé 60 emplacements fixes. Chaque chiffre apparaît et disparaît en quatre secondes, avec un départ décalé, puis JavaScript le renouvelle pendant qu’il est invisible.

- **Cadrage du portrait sur mobile** — Remonter légèrement le visage sur l’accueil. Codex a décalé le portrait de 4 % de la largeur de l’écran vers le haut et vérifié que le titre et le bouton restaient en place dans les deux langues.

- **Vitesse et taille du lien secret** — Accélérer les fondus de 50 % et aligner la taille du lien sur celle de « Contact ». Codex a réduit le cycle de 4 à 2,67 secondes et centré deux rangées de chiffres dans la hauteur d’une ligne de texte.

- **Deuxième ajustement du portrait** — Remonter encore un peu le visage sur mobile. Codex a remonté la photo d’environ 16 pixels supplémentaires au format iPhone 15 et ajusté le dégradé noir au bas de l’image.

- **Chiffres binaires** — Limiter le motif du lien secret aux 0 et aux 1. Codex a modifié le tirage aléatoire et le motif fixe affiché sans JavaScript.

- **Repères des rubriques** — Garder un seul trait oblique sur l’accueil et remplacer les trois traits ailleurs par la petite icône 3D tournante. Codex a distingué les deux accueils dans le HTML et réutilisé l’emblème animé en CSS à gauche des libellés, avec une version fixe si la réduction des animations est activée.

Pour chaque usage, préciser personnellement ce qui a été gardé, modifié ou rejeté, pourquoi, et ce qui a été appris.

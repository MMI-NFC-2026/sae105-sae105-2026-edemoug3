# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
Maquette Figma consultée mercredi matin. L’accueil est composé sur un cadre mobile de 360 px de large ; le composant d’en-tête utilise le pictogramme du livre ouvert. Les composants montrent aussi les états du menu, le pied de page, les boutons, les étiquettes et les pictogrammes. La page « R112 · Visionneuse photos » présente l’état ouvert sur la rencontre avec Hélène Varenne, avec ses commandes et sa légende.

## Le HTML
Les sept pages HTML sont créées à partir de `CONTENU.md`, puis relues avec la maquette pour corriger les espaces typographiques et ajouter le pictogramme du livre ouvert dans l’en-tête. Le carrousel de l’accueil est piloté par `carousel.js`. Une vidéo Pexels de rencontre autour d’un livre (1 min 02, 41,5 Mio) est intégrée avec des sous-titres descriptifs français ; elle n’atteint pas les 1 min 30 initialement demandées. Le plan illustratif de Montbéliard est intégré à Contact ; son repère est indicatif, l’adresse appartenant au client fictif. Les quatre logos des partenaires fictifs sont des créations SVG originales.

## Le CSS
Le site est cadré à 360 px pour correspondre à la maquette mobile. Le fond des pages est blanc ; le quadrillage est limité au bloc d’accroche, et le bloc des rencontres a un fond gris clair comme dans Figma. Les titres utilisent Chivo Mono, le texte Public Sans ; les deux polices sont locales. Les images de cartes sont recadrées et les autres restent fluides. La grille et le titre en dégradé réalisent le défi de la charte. Le violet reste un accent sur les boutons et certains éléments ; le pied de page et la citation sont bleu nuit.

## Le défi de ma charte
Le fond quadrillé utilise des dégradés répétitifs et les titres un dégradé découpé dans le texte (`background-clip: text`).

## L’accessibilité
Les pages utilisent des titres hiérarchisés, des libellés de formulaire, des textes alternatifs et des repères de navigation. La visionneuse est ouverte par des boutons nommés, annonce la position dans la galerie, ferme avec Échap et rend le focus à la photo activée.

## Le poids des pages
Les 11 images du dépôt sont déjà en JPEG et leur plus grand côté est de 1 920 px au maximum ; elles n’ont pas été réexportées.

## Le JavaScript
`carousel.js` gère le carrousel d’accueil. `photo-viewer.js` ajoute une boîte de dialogue modale aux images de la rencontre avec Hélène Varenne et du club de lecture : navigation entre les photos, fermeture, légendes disponibles et retour du focus à la photo ouverte.

## L’hébergement et la mise en ligne
Le site est publié sur Netlify à l’adresse https://marquepages.netlify.app (vérifiée : réponse HTTP 200). Le README contient aussi cette URL.

## L’IA
Pour préparer le portfolio, j’ai demandé à l’IA une petite aide pour repérer des preuves dans les fichiers, organiser le tableau des apprentissages critiques et formuler une trace. J’ai vérifié les éléments cités dans le dépôt ; les niveaux proposés restent à confirmer selon mon autonomie réelle.

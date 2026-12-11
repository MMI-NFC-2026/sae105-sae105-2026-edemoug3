# Portfolio de compétences — SAÉ 105

> **Premier positionnement à confirmer avec ton expérience réelle.** Garde un niveau seulement s’il correspond à ce que tu as fait et peux expliquer ; chaque niveau renvoie à une preuve du dépôt.

## Mes apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| **AC14.01** · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | L’historique montre plusieurs étapes de réalisation : commits `c5c4e53` (carrousel) et `f54b310` (visionneuse). Les polices sont aussi intégrées localement dans [`fonts/`](./fonts/). |
| **AC14.02** · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait seul | La page de rencontre utilise `main`, `nav`, `article`, des sections nommées et des titres hiérarchisés ([`rencontre-helene-varenne.html`, lignes 36–49](./rencontre-helene-varenne.html#L36)). Le CSS prévoit notamment une adaptation aux petits écrans ([`styles.css`, ligne 822](./styles.css#L822)). |
| **AC14.03** · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | Le carrousel est piloté par [`carousel.js`, lignes 38–49](./carousel.js#L38) ; la visionneuse ajoute navigation, fermeture avec Échap et retour du focus ([`photo-viewer.js`, lignes 57–74](./photo-viewer.js#L57)). |
| **AC14.04** · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | Fait avec aide | L’URL Netlify est renseignée dans [`README.md`](./README.md) et le site répond actuellement en HTTP 200 : [marquepages.netlify.app](https://marquepages.netlify.app/). À compléter par une preuve de la configuration ou du déploiement si tu l’as réalisée. |

## Une trace significative — rendre les photos consultables

**Situation.** Pendant la réalisation de la page « Rencontre avec Hélène Varenne » et de la page du club de lecture, j’ai ajouté une visionneuse pour agrandir les photos ([`rencontre-helene-varenne.html`, lignes 76–79](./rencontre-helene-varenne.html#L76)).

**Mon retour.** Je voulais permettre de regarder les images sans quitter la page.  
J’ai ajouté une boîte de dialogue avec des commandes pour passer d’une photo à l’autre et afficher sa légende.  
J’ai aussi prévu la fermeture avec Échap et le retour du focus sur la photo ouverte.  
Avec le recul, je vérifierais plus tôt le fonctionnement clavier et les annonces du lecteur d’écran.

**Composante essentielle illustrée :** développer des interactions utiles et accessibles dans une interface Web.

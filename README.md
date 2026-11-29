# Mon compteur d'heures supplémentaires — PWA

Application web progressive autonome en français. Aucune API distante, aucun compte, aucune télémétrie applicative. Données persistées dans IndexedDB du navigateur.

## Publication gratuite sur GitHub Pages

1. Créez/connectez-vous à un compte sur https://github.com.
2. Créez un dépôt public nommé `compteur-heures`.
3. Décompressez l'archive ZIP sur votre ordinateur.
4. Dans le dépôt GitHub, choisissez **Add file > Upload files**.
5. Glissez-déposez tous les fichiers et dossiers du projet (index.html doit être à la racine), puis validez avec **Commit changes**.
6. Ouvrez **Settings > Pages**.
7. Dans **Build and deployment**, choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
8. Attendez la publication. GitHub affiche une adresse du type `https://VOTRE-PSEUDO.github.io/compteur-heures/`.

GitHub héberge les fichiers statiques et reçoit les requêtes HTTP de consultation du site. Les saisies d'heures ne sont pas envoyées à GitHub.

## Installation sur Samsung Galaxy A56

1. Ouvrez Google Chrome et saisissez l'adresse GitHub Pages complète.
2. Attendez que la page soit entièrement chargée une première fois.
3. Ouvrez le menu Chrome (⋮).
4. Choisissez **Installer l'application** ou **Ajouter à l'écran d'accueil**, selon la version de Chrome.
5. Confirmez. L'icône « Compteur H+ » apparaît sur l'écran d'accueil.
6. Lancez l'application depuis cette icône. Après le premier chargement et l'installation du Service Worker, les ressources principales sont disponibles hors ligne. Faites un premier lancement en ligne avant de passer en mode avion pour vérifier.

## Utilisation quotidienne et sauvegardes

- Ajouter ou retirer : saisir heures, minutes et date, puis enregistrer.
- Modifier/supprimer : boutons ✎ et × de chaque opération.
- Réglages > Sauvegardes : export Excel, CSV ou JSON.
- Le JSON est le format à conserver pour une restauration complète des réglages et ajustements de semaines.
- Stockez une copie de sauvegarde hors du téléphone (ordinateur ou espace de fichiers de votre choix). Aucun fichier n'est synchronisé automatiquement.

## Mise à jour sans perte de données

1. Exportez d'abord une sauvegarde JSON.
2. Remplacez les fichiers du dépôt GitHub par la nouvelle version, sans changer l'origine et le chemin du site.
3. Le Service Worker télécharge les nouveaux fichiers et remplace son cache. Il ne supprime ni ne recrée la base IndexedDB.
4. Fermez puis rouvrez l'application ; si l'ancienne interface reste affichée, fermez-la complètement et relancez-la.
5. Vérifiez le solde et réalisez une nouvelle sauvegarde.

Ne changez pas le nom de domaine, le sous-chemin du dépôt ni le nom de la base IndexedDB lors d'une mise à jour ordinaire.

## Limites importantes

- Les données sont stockées dans le profil Chrome sur cet appareil. La suppression des données du site, la désinstallation/effacement des données Chrome ou une réinitialisation du téléphone peut supprimer les saisies.
- Le mode privé/incognito n'est pas adapté.
- Une sauvegarde téléchargée est une copie indépendante ; il faut la renouveler manuellement.
- IndexedDB offre une persistance durable dans l'usage normal, mais le navigateur ou le système peut purger des données sous certaines contraintes de stockage. Conservez des sauvegardes régulières.
- L'installation PWA et le Service Worker exigent HTTPS (ou localhost en développement).
- Le partage natif est dépendant du navigateur ; les exports sont toujours proposés en téléchargement.

## Tests manuels conseillés

1. Ajouter 02:30 puis retirer 03:45 : le solde doit être -01:15.
2. Ajouter 125:30 : affichage +125:30.
3. Modifier et supprimer une saisie : solde et synthèses se recalculent.
4. Créer plusieurs saisies le même jour et vérifier le bilan journalier.
5. Créer des opérations fin décembre et début janvier : semaines ISO distinctes.
6. Modifier la base par défaut puis ajuster une semaine ; vérifier que l'ajustement est conservé.
7. Exporter CSV, Excel et JSON ; restaurer le JSON après confirmation.
8. Recharger la page, fermer Chrome, puis tester le lancement en mode avion.

## Taxonomie

La galerie est une aide naturaliste indicative. Référence documentaire consultée : TAXREF v18.0 (2025), PatriNat (OFB-CNRS-MNHN-IRD), MNHN. La version v18.0 est la dernière version stabilisée identifiée dans les sources consultées pour cette livraison. Attention : les 34 couples nom français/nom scientifique n’ont pas tous fait l’objet d’une réconciliation automatisée par CD_NOM avec le fichier complet TAXREF ; les remarques dans la galerie signalent les cas sensibles. Ne pas utiliser cette galerie comme référentiel taxonomique opposable sans vérification individuelle dans TAXREF-Web ou le fichier officiel.

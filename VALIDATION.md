# Vérifications — 29 novembre 2026

Application publiée et visitée : **https://slyverhawk.github.io/mes-recettes-ninja/**.

## Tests automatiques

`node --test tests.mjs` : **14 tests réussis, 0 échec**. Syntaxe des modules et du service worker vérifiée avec Node.

- Conservation des 48 identifiants et des liens sources originaux ; deux articles distingués.
- Migration v4/v2/v1 et import d’une ancienne sauvegarde complète : aucune substitution silencieuse au catalogue publié, ajouts préservés, différences à examiner.
- Acceptation d’un ancien réglage Ninja sans rétablir les anciennes quantités.
- Modifications par champ, conflits de mise à jour explicites et masquages persistants.
- Import récent conservateur, suppressions à confirmer, sauvegardes invalides et clés dangereuses rejetées.
- Stockage corrompu ou refusé, conservation des anciennes clés et copies de secours.
- Recherche multi-ingrédients en ET, accents, ligatures, tri français et filtres.
- Informations requises et illustrations sur les 46 recettes indiquées complètes.
- Manifest relatif, dimensions réelles des deux icônes PNG.
- Service worker : précache atomique, isolation des caches, navigation depuis le cache, réponse 503 pour une ressource absente hors connexion, installation interrompue.

## Publication et parcours réellement observés

- Authentification officielle GitHub CLI sur Slyverhawk, puis envoi sur main sans écrasement divergent. Aucun identifiant dans le code.
- GitHub Pages activé depuis main / racine, HTTPS imposé, déploiement réussi. Version `2026.11.29.4` et 48 fiches retournées par le catalogue public.
- Les onze ressources de production répondent en HTTP 200 avec leur type attendu, dont les modules JavaScript, le manifest et les icônes.
- Application ouverte dans le navigateur intégré : 48 fiches, dont 46 recettes complètes et 2 articles. Illustrations chargées.
- Affichage mobile 390 × 844 sans débordement horizontal. Recherche `LENTILLES EPINARDS` : un seul résultat, le dahl. Filtre Mixte + mangue : la recette de poulet attendue.
- Fiche du dahl : quantités cochables, portions, trois temps, étapes, méthodes et source visibles. Case cochée conservée après rechargement et mise à jour.
- Édition d’une note, enregistrement local, puis mise à jour effective vers `2026.11.29.4` : note personnelle conservée. Retour à la fiche publiée possible, avec copie de secours. Données de test rétablies ensuite.
- Masquage du dahl, rechargement : toujours masqué. Restauration dans Mes données : fiche de nouveau disponible.
- Export réel depuis le bouton Exporter : fichier JSON téléchargé, format `mes-recettes-ninja`, schéma 5, catalogue de 48 fiches et préférences séparées.
- Service worker installé et statut « Livre prêt hors connexion » affiché. Console sans erreur lors du premier contrôle de l’application déployée.
- Correction d’un cas de premier onglet ouvert sans contrôleur : le clic explicite de mise à jour autorise désormais son rechargement. Une édition ouverte ou un échec d’enregistrement en mémoire bloque le rechargement automatique.

## Limites explicites

Le navigateur disponible ne fournit pas de simulation de coupure réseau. Le fonctionnement hors connexion est couvert par les tests du service worker et son installation réelle ; le passage en mode avion et l’installation sur un téléphone Android réel n’ont pas été effectués par l’agent, qui n’a pas accès au téléphone. Le transfert de fichiers par le sélecteur du navigateur intégré échoue dans cet environnement : l’import est testé automatiquement, pas par un parcours de sélecteur réussi.

Aucun test de cuisson réel n’est effectué. « Recette complète » décrit la présence des informations, avec variantes de remplacement et estimations signalées. Les adaptations AF400EUCP restent des propositions non testées. L’article sur l’avoine demeure incomplet et est présenté comme tel.

Aucun abonnement, service payant, API payante ni facturation activée.

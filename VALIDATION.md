# Vérifications — reprise du 28 novembre 2026

`node --test tests.mjs` : **13 tests réussis, 0 échec**.

- Conservation des 48 identifiants, de tous les liens sources originaux et des deux articles.
- Migration du catalogue ancien v4 et des clés v1/v2 : catalogue publié prioritaire, ajouts préservés et différences explicites.
- Mise à jour après modification locale, avec conflit sur le même champ.
- Masquages conservés après rechargement et mise à jour.
- Import ancien et récent sans écrasement silencieux ; choix pour les suppressions importées.
- Sauvegardes invalides, clés dangereuses, stockage corrompu ou interdit.
- Recherche par plusieurs ingrédients en ET, accents et ligatures, tri français et filtres.
- Champs requis et illustrations présents sur les fiches indiquées complètes.
- Manifest, chemins relatifs et dimensions réelles des icônes PNG.
- Service worker : précache atomique, isolation des caches, ressources absentes hors connexion et échec d’installation.
- Syntaxe JavaScript vérifiée avec Node pour les modules et le service worker.

## En cours

- Contrôle visuel et parcours dans le navigateur : le serveur local écoute, mais les requêtes locales expirent dans cet environnement. Vérification prévue sur l’adresse déployée.
- GitHub : dépôt public créé et vérifié dans le navigateur : https://github.com/Slyverhawk/mes-recettes-ninja. Le connecteur renvoie une permission insuffisante pour écrire ; publication par la session web déjà authentifiée.
- GitHub Pages : pas encore activé ni vérifié à ce stade du journal.
- Installation sur un téléphone Android réel : non effectuée par l’agent, qui n’a pas accès au téléphone.

Aucun test de cuisson réel n’est effectué. « Recette complète » décrit la présence des informations ; les adaptations AF400EUCP restent des propositions non testées. Les variantes de remplacement et les manques sont signalés sur les fiches.

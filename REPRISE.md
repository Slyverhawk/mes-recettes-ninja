# État conservé — 29 novembre 2026

Application publiée et vérifiée : **https://slyverhawk.github.io/mes-recettes-ninja/**.
Dépôt public : **https://github.com/Slyverhawk/mes-recettes-ninja**. Branche main, GitHub Pages à la racine, HTTPS imposé. Authentification officielle GitHub CLI terminée sur le compte Slyverhawk ; aucun jeton dans le projet.

## Travail livré

Projet repris sans remise à zéro ; dossier de transfert sur le Bureau inchangé. Les 48 identifiants et liens sources initiaux sont préservés, y compris les deux recettes maison.

Catalogue `2026.11.29.4` : 46 recettes complètes, 2 articles dont celui sur l’avoine encore inaccessible et explicitement incomplet. Les variantes de remplacement sont indiquées sur les fiches et dans RAPPORT_SOURCES.md. Les 48 illustrations SVG sont originales, gratuites et embarquées. Adaptations Ninja indicatives, non testées en cuisine.

Stockage v5 séparant catalogue, différences locales, ajouts, masquages et cases ; migration v4/v2/v1 et import sans régression automatique du catalogue. Comparaisons explicites et copies de secours. Service worker versionné, mise à jour choisie et précache atomique.

14 tests Node réussis. Recherche, filtres, édition, export, persistance des cases, masquage/restauration et mise à jour vérifiés dans l’application déployée. Détails et limites dans VALIDATION.md. Installation Android réelle et essai en mode avion restent à réaliser sur le téléphone de l’utilisateur.

## Pour les futures modifications

1. Lire intégralement AGENTS.md et inspecter l’état local/distant avant toute mutation Git.
2. Ne travailler que dans ce dépôt isolé, pas dans le dépôt Android voisin. Préserver toutes les fiches.
3. Lancer les tests appropriés et vérifier les parcours concernés. Après tout changement de production, lancer `node tools/release.mjs`.
4. Committer sur main, pousser vers origin, attendre le déploiement Pages puis vérifier l’URL et la version du catalogue.
5. Tenir README.md, RAPPORT_SOURCES.md et VALIDATION.md à jour. Ne pas transformer une source inaccessible en recette originale prétendument consultée.

GitHub CLI officiel gratuit : `.tools/gh/bin/gh.exe` (ignoré par Git). Le connecteur GitHub permet la lecture mais refuse l’écriture avec 403 ; utiliser le CLI authentifié. Ne jamais afficher ni enregistrer un jeton dans le code ou le chat. Budget toujours strictement 0 €.

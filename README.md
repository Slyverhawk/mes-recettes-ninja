# Mes recettes Ninja – AF400EUCP

PWA personnelle en français, reprise du livre HTML V1.4 : **48 identifiants conservés**, avec leurs liens d’origine. Aucun abonnement, aucune API payante et aucun compte nécessaire pour cuisiner.

## Publication gratuite (GitHub Pages)

Le dépôt public est `Slyverhawk/mes-recettes-ninja`. GitHub Pages est configuré sur **main / racine**, avec HTTPS imposé. Application publiée et vérifiée le **29 novembre 2026** : **https://slyverhawk.github.io/mes-recettes-ninja/**. Les résultats et les limites des tests sont consignés dans `VALIDATION.md`.

Sur Android : ouvrir l’adresse dans **Chrome** avec Internet, attendre **Livre prêt hors connexion**, puis utiliser **⋮ → Ajouter à l’écran d’accueil → Installer**. Le libellé varie selon la version de Chrome. Le livre et ses illustrations sont ensuite disponibles hors connexion.

Les nouvelles versions se téléchargent lorsque l’appareil est connecté. Le bouton **Mettre à jour** applique la version prête ; terminer d’abord une édition en cours. Aucun fichier à télécharger ou réinstaller manuellement. L’adresse reste identique tant que le compte, le dépôt et l’hébergement sont conservés.

## Éditions et sauvegardes

Les recettes éditées depuis le téléphone sont enregistrées localement dans le navigateur, **pas** automatiquement sur GitHub. Les appareils ne sont pas synchronisés. Utiliser **Exporter** pour sauvegarder les modifications avant de changer de téléphone, de navigateur ou d’adresse.

Le catalogue publié (`catalogue.json`) est séparé des différences personnelles (`ninja-book-v5`), des ajouts, masquages et cases cochées. Les anciennes clés v4/v2/v1 sont conservées et leurs copies brutes récupérables. Les anciennes fiches identiques au livre initial ne remplacent pas le nouveau catalogue. Les différences apparaissent dans **Mes données** avant toute application.

Quand une publication et une modification personnelle changent le même champ, le contenu publié s’affiche jusqu’au choix explicite dans **Mes données**. Les autres champs continuent à recevoir les améliorations. Les nouveaux masquages survivent aux mises à jour et restent restaurables.

Une absence dans une ancienne liste ne permet pas de distinguer suppression et fiche absente à l’époque : elle ne devient pas automatiquement un masquage. **Importer** fusionne les données sans remplacer silencieusement le catalogue ; conflits et suppressions importées nécessitent un choix. **Exporter les copies de secours** conserve aussi les anciens fichiers bruts, y compris les données illisibles.

Si le stockage est plein ou refusé, un message demande d’exporter avant de fermer. Aucune clé GitHub n’est embarquée dans le navigateur.

## État du catalogue et droits

**46 recettes complètes et 2 articles** : planning vérifié, article sur l’avoine à compléter car la source reste inaccessible. Plusieurs recettes utilisent une source de remplacement explicitement indiquée ; elles ne sont pas présentées comme les recettes originales introuvables. Voir `RAPPORT_SOURCES.md` pour le bilan par fiche, les consultations, les variantes et les blocages. Les estimations de temps et de portions sont identifiées. Les quantités « au goût » ou de couverture ne sont pas remplacées par des chiffres inventés.

Les adaptations AF400EUCP sont **indicatives et non testées en cuisine**. Le modèle à deux tiroirs n’est pas un autocuiseur : sauces, riz, lentilles et soupes se préparent généralement en casserole ou au wok. Contrôler la cuisson à cœur et fractionner en plusieurs petits plats ou fournées.

Les 48 illustrations SVG sont originales, gratuites, intégrées au catalogue et disponibles hors connexion. Elles ne sont pas les photos des recettes sources. Voir `ILLUSTRATIONS.md` pour la mise à disposition CC0. Les droits des auteurs sur les recettes et photos originales sont préservés ; leurs photos ne sont pas copiées.

## Développement et mises à jour

Aucune dépendance nécessaire. Tests : `node --test tests.mjs`. Aperçu local : `node tools/serve.mjs` puis `http://127.0.0.1:4173/mes-recettes-ninja/`.

Après modification du catalogue ou du code : lancer les tests, vérifier les parcours, puis exécuter **`node tools/release.mjs`** pour recalculer l’empreinte du cache. Committer et publier les fichiers de production sur **main**, à la racine. Attendre la fin du déploiement et vérifier l’adresse HTTPS.

Fichiers de production : `index.html`, `app.css`, `app.mjs`, `storage.mjs`, `catalogue.json`, `legacy-catalogue.json`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `illustration.svg`, `.nojekyll`.

Le service worker installe un ensemble cohérent de fichiers avant activation. Un téléchargement incomplet conserve la version précédente. Seuls les caches de cette application sont nettoyés ; aucune réponse HTML n’est substituée à une image ou à un module absent hors connexion.

Les scripts `tools/catalogue.mjs`, `tools/complete-catalogue.mjs` et `tools/illustrate.mjs` documentent la constitution du catalogue de cette reprise. `tools/prepare-ui.mjs` est une transformation ponctuelle du HTML transféré, à ne pas relancer sur l’interface déjà transformée. Les pages sources téléchargées sont des documents de travail ignorés par Git, jamais republiés. Les données initiales sont dans `research/original-catalogue.json` et `legacy-catalogue.json`.

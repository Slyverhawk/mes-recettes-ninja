# Reprise de publication — 29 novembre 2026

## Travail conservé

Projet repris sans remise à zéro dans ce dossier. AGENTS.md du transfert a été lu intégralement. Dossier de transfert sur le Bureau inchangé.

Commits locaux : `08af58e` (projet initial, 48 fiches) puis `75e791b` (catalogue, interface, stockage et PWA).

Catalogue `2026.11.28.3` : 48 identifiants, 46 recettes complètes, 2 articles dont un article sur l’avoine inaccessible et explicitement signalé. Sources de remplacement signalées dans les fiches. 48 illustrations SVG originales embarquées, sans photos copiées ni service payant. Adaptations Ninja indicatives, non testées en cuisine.

Stockage v5 séparant catalogue et différences locales, migration v4/v2/v1 sans remplacement automatique, comparaisons explicites, masquages restaurables et sauvegardes conservatrices. Service worker avec précache atomique versionné.

13 tests Node réussis. Les parcours de navigateur et le test hors connexion réel restent à effectuer. Le serveur local démarre mais les requêtes expirent dans cet environnement.

## Dépôt et blocage actuel

Le dépôt public **Slyverhawk/mes-recettes-ninja** a été créé et vérifié avec la session web de Slyverhawk. Le 29 novembre, son API indique encore une taille de 0 : **aucun envoi confirmé, aucune publication Pages confirmée**.

- Connecteur GitHub : lecture possible, écriture refusée avec `Resource not accessible by integration` (403). Ne pas répéter les mutations refusées sans changement de droits.
- Git push avec réutilisation non interactive du gestionnaire d’identifiants : commande restée sans réponse puis annulée ; aucun commit distant détecté.
- Téléversement par le navigateur intégré : le sélecteur de fichiers s’ouvre, mais `setFiles` échoue avec une continuation expirée, y compris pour un seul petit fichier. Aucun commit web effectué. Ne pas insister sur cette voie à l’identique.
- GitHub CLI officiel gratuit téléchargé dans `.tools/gh/bin/gh.exe` (ignoré par Git). Une connexion officielle `gh auth login` permet d’obtenir un code d’activation. L’utilisateur doit terminer l’autorisation, sans communiquer de mot de passe ni de jeton dans le chat.

## Étapes après authentification

1. Vérifier `gh auth status` sans afficher de jeton et `gh api user --jq .login` : compte attendu Slyverhawk.
2. Inspecter le dépôt et les références distantes avant d’envoyer ; ne pas écraser de dépôt divergent.
3. Publier les commits locaux sur `main` avec `git push -u origin main` (remote déjà configuré).
4. Configurer GitHub Pages gratuitement sur `main` / `/` via l’API officielle `gh api`, ou la session web authentifiée. Aucun plan payant.
5. Attendre le déploiement et vérifier **https://slyverhawk.github.io/mes-recettes-ninja/**, les ressources, l’interface mobile, la recherche, les cases, l’édition, les sauvegardes et le fonctionnement hors connexion.
6. Corriger les éventuels problèmes, lancer les contrôles pertinents puis `node tools/release.mjs` avant tout nouvel envoi de fichiers de production.
7. Mettre VALIDATION.md à jour avec les résultats observés. Ne pas présenter l’URL comme publiée tant qu’elle n’a pas été vérifiée.

L’utilisateur a demandé de réaliser la création, l’envoi et la publication et a confirmé « fais le ». Aucune nouvelle autorisation de publication n’est nécessaire ; seule l’authentification peut exiger son intervention. Budget strict 0 €.

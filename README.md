# Site BoardDeck

Le site est un site statique, sans dépendance de build. Le workflow `../.github/workflows/publish-site.yml` publie automatiquement le contenu de ce dossier sur GitHub Pages à chaque mise à jour de `main`.

## Activation de GitHub Pages

Dans le dépôt GitHub, ouvrir **Settings → Pages**, puis choisir **GitHub Actions** comme source. Après le premier déploiement, le site sera disponible à l'adresse affichée dans cette page de configuration.

## Téléchargement de BoardDeck

Les boutons du site pointent vers la dernière release. Pour activer le téléchargement direct, joindre l'exécutable autonome avec un nom commençant par `BoardDeck` et se terminant par `.exe` (par exemple `BoardDeck.exe`) aux fichiers de la release. Le site détecte cet asset automatiquement.

À chaque nouvelle version, mettre à jour `version.txt` à la racine du dépôt et publier l'exécutable dans la release correspondante.

# Ma cuisine — lecteur de recettes

Site statique, en français, en lecture seule. Pas de compte, de formulaire de modification, de stockage local ni de dépendance externe. Le site GitHub Pages utilise la branche main à la racine si elle est activée.

- `recettes/` : un fichier HTML autonome par recette. Ouvrir dans un navigateur, envoyer tel quel ou utiliser Imprimer / PDF. Les ingrédients, les quantités, la préparation et les ustensiles sont inclus. Aucune donnée d'historique dans ces fichiers.
- `photos/` : images réelles des réalisations.
- `catalogue.json` : index des recettes, dates des réalisations, avis et chemins des photos. Le nombre de réalisations est calculé à partir du tableau correspondant, pas saisi à la main. Une recette sans réalisation est à faire.
- `index.html`, `app.js`, `style.css` : interface de lecture responsive, sans édition.
- `AGENTS.md` : instructions de maintenance.

Pour le site local : servir le dossier avec un serveur HTTP, par exemple `python -m http.server 8000`, puis ouvrir http://localhost:8000. Les fichiers individuels fonctionnent aussi hors ligne sans serveur. Le bouton de téléchargement fournit le HTML autonome. L'historique et les photos sont visibles uniquement dans la fiche du site.

Données initiales migrées le 9 décembre 2026 : 11 recettes, 4 réalisations documentées. Les recettes anciennes sont parfois reconstituées et certaines quantités indicatives. La précédente application est conservée dans la branche `archive-carnet-v2`. Le dépôt est public ; ne pas y stocker d'informations ou photos que l'utilisateur veut garder privées.

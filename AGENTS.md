# Règles de maintenance du carnet

Lire `data.js` avant toute modification. Le fichier est une affectation `window.CUISINE_DATA = { ... };` dont le contenu est du JSON strict. Conserver `version: 1`, les identifiants stables, le format ISO des dates (AAAA-MM-JJ, heure locale Europe/Paris pour la détermination du jour), les collections existantes et les champs. Mettre `updated` à la date effective de modification. Ne pas remplacer un stock inconnu par zéro. Ne pas inventer de consommation, de préférence, de date, de note, de photo ou de quantité. Le champ `note` global décrit la provenance et les limites de l'inventaire ; le réviser lorsque celles-ci évoluent.

## Collections

- `inventory`: id, name, category, location, quantity (nombre ou null), unit, date (ou chaîne vide), dateType (DLC/DDM/à vérifier/vide), status (confirmé/estimé/à vérifier), note.
- `equipment`: id, name, quantity, note.
- `preferences`: id, name, level (adoré/aimé/accepté/évité), note.
- `recipes`: id, name, category, status (proposée/prévue/testée/à refaire/à éviter), minutes, servings, ingredients [{id de l'inventaire, name, amount, unit}], steps [], equipment [], note, rating (1–5 ou null), photo (chemin relatif ou data URI JPEG/PNG/WebP).
- `meals`: id, date, recipeId (ou vide), name, verdict (non noté/adoré/aimé/neutre/pas aimé), rating (1–5 ou null), note, photo.
- `plans`: id, date, recipeId, name, note.
- `shopping`: id, name, done (booléen), note.

Pour un repas réellement mangé : ajouter au journal une seule fois, marquer la recette testée si elle était seulement proposée/prévue, enlever le plan correspondant si applicable, ajuster les stocks uniquement sur les quantités réellement utilisées et unités compatibles, ou indiquer qu'il faut les vérifier. Un plat proposé ou programmé ne constitue jamais une consommation. Un avis sur une proposition ne constitue pas un avis de dégustation. Conserver l'historique des repas même si une recette est supprimée. Les notes sur les quantités approximatives doivent rester visibles.

Pour une photo : associer au repas ou à la recette choisie, conserver l'original hors dépôt si nécessaire. Éviter les métadonnées personnelles. Ne pas prétendre avoir transféré une image si le transfert échoue. Pour les dates alimentaires : distinguer DLC et DDM, vérifier les produits ouverts séparément. Ne pas déduire qu'un produit est sûr uniquement d'après une date.

Ne jamais stocker de jeton GitHub, de mot de passe ou de données personnelles inutiles. Ne jamais rendre le dépôt public ni activer un hébergement public sans demande explicite. Faire des commits descriptifs. Après une mise à jour, annoncer les modifications effectivement réalisées, les quantités inconnues et les éventuels échecs.

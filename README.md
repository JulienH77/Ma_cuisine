# Mon carnet de cuisine

Application personnelle statique, sans dépendance, sans compte supplémentaire et sans serveur. Interface en français, adaptée au téléphone et au PC.

## Démarrer

1. Décompresser l'archive et ouvrir `index.html` dans un navigateur moderne (les trois fichiers JS/CSS doivent rester à côté).
2. Pour une utilisation privée via GitHub : créer un dépôt **privé**, par exemple `carnet-cuisine`, et y déposer les fichiers à la racine. Le dépôt ne contient aucun secret, mais contient des habitudes alimentaires personnelles.
3. Pour héberger le site : GitHub Pages peut publier une branche, si le compte et le dépôt le permettent. Attention : une page GitHub Pages peut être publique même si le dépôt est privé. Ne pas activer Pages sans accepter la visibilité des données. Pour garder les données privées, utiliser le site en local et le dépôt privé comme sauvegarde, ou un hébergement avec authentification.

## Fonctions

- Accueil, inventaire et alertes de dates, journal des repas, menus, goûts, ustensiles, courses.
- Recettes : durée, portions, ingrédients, étapes, matériel, notes, avis et photo. Comparaison indicative aux stocks à partir des identifiants d'ingrédients ; pas de conversion d'unités ni de calcul de quantités pour plusieurs repas.
- Recherche, filtres, ajout/modification/suppression, confirmation d'un repas prévu, photos compressées.
- Les repas confirmés ne déduisent pas automatiquement les ingrédients : les portions réellement utilisées doivent être renseignées dans l'inventaire.

## Deux modes de modification

**Avec ChatGPT et GitHub** : connecter GitHub, autoriser ce dépôt privé, puis donner son lien à ChatGPT. Demander par exemple « J'ai mangé les nouilles ce soir, j'ai utilisé un œuf et 80 g de nouilles, j'ai adoré. Mets à jour mon carnet. » L'assistant doit lire `data.js`, modifier les collections pertinentes puis écrire le fichier dans le dépôt, si ses permissions d'écriture le permettent. Une photo envoyée dans le chat peut être intégrée si son contenu est accessible à l'assistant ; les outils GitHub disponibles acceptent les fichiers texte, donc une petite image encodée en data URI peut être enregistrée dans `data.js` lorsque le transfert des octets est possible. Sinon ajouter la photo via le navigateur et exporter.

**Depuis l'interface** : les modifications sont enregistrées dans le stockage local du navigateur. Elles ne sont pas envoyées sur GitHub automatiquement. Bouton Exporter : télécharge le `data.js` mis à jour. Remplacer le fichier correspondant dans GitHub (ou le dossier local) puis valider le commit. Importer accepte aussi du JSON brut compatible. Une version locale prend la priorité sur la version du dépôt ; après export et commit, choisir « Recharger la version du dépôt » pour repartir de cette dernière. Avant de changer d'appareil ou de vider les données du navigateur, exporter. Ne pas conserver une version locale modifiée en parallèle d'une modification GitHub sans les réconcilier.

Les images choisies via le navigateur sont redimensionnées à 1000 px maximum et intégrées aux données. Le stockage navigateur est limité : exporter régulièrement, ou utiliser des images séparées dans `photos/` (chemin relatif `photos/nom.jpg`). Les données ne sont transmises à aucun service par l'application elle-même.

## Structure

- `index.html` : interface ; `style.css` : présentation ; `app.js` : fonctions.
- `data.js` : source de données versionnée, éditable et exportable.
- `AGENTS.md` : règles de mise à jour par un assistant.
- `photos/` : dossier facultatif d'images versionnées.

La base initiale est une reconstruction du bilan du 7 décembre 2026 à 23h15. Le repas du 8 décembre n'est pas confirmé. Les quantités approximatives et les emplacements inconnus sont identifiés, et les dates doivent être contrôlées sur les emballages. Les recettes testées ont des étapes reconstituées, pas nécessairement les quantités exactes réellement utilisées. Les avis non communiqués ne sont pas inventés.

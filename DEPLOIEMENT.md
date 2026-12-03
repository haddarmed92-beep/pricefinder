# Déployer PriceFinder sur Internet

Ce projet utilise Next.js et peut être hébergé sur Vercel.

## Avant de commencer

Crée un compte gratuit sur :
- GitHub : https://github.com/
- Vercel : https://vercel.com/

## Étape 1 — Mettre le projet sur GitHub

1. Décompresse `pricefinder-v02.zip` sur ton ordinateur.
2. Connecte-toi à GitHub et crée un nouveau dépôt nommé `pricefinder`.
3. Choisis un dépôt privé si tu préfères garder le code privé.
4. Ajoute les fichiers du dossier `pricefinder-v02` au dépôt. Il faut envoyer le contenu du dossier, pas le fichier ZIP.
5. Valide l'envoi des fichiers.

Tu peux aussi utiliser GitHub Desktop si tu préfères une application avec interface graphique :
https://desktop.github.com/

## Étape 2 — Publier sur Vercel

1. Connecte-toi à https://vercel.com/ avec ton compte GitHub.
2. Clique sur « Add New… » puis « Project ».
3. Sélectionne le dépôt `pricefinder`.
4. Vercel détecte automatiquement Next.js.
5. Garde les paramètres proposés par défaut.
6. Clique sur « Deploy ».

Après la compilation, Vercel affiche une adresse publique en `vercel.app`.

## Étape 3 — Vérifier le site

Ouvre l'adresse fournie par Vercel sur ton ordinateur et ton téléphone.
Teste la recherche, les catégories, le tri et les favoris.

## Mises à jour

Quand tu modifies les fichiers et que tu envoies les changements sur GitHub, Vercel peut automatiquement republier le site.

## Important

- Les prix affichés dans cette version sont des exemples fictifs.
- Le prototype n'interroge pas Amazon, Fnac, Cdiscount ou d'autres vendeurs en direct.
- Ne publie aucune clé secrète ou mot de passe dans le code.
- Le nom de domaine personnalisé pourra être ajouté plus tard.
- Avant un lancement public commercial, il faudra notamment connecter des sources de prix autorisées, afficher les dates de mise à jour et traiter les données personnelles conformément aux règles applicables.

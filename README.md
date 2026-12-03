# PriceFinder v0.2

Prototype local d'un comparateur de prix. L'interface est interactive et utilise des données fictives.

## Prérequis

- Node.js 20.9 ou supérieur
- Un navigateur récent (Chrome, Firefox, Edge ou Safari)
- Une connexion Internet lors de la première installation des dépendances

## Installation

1. Décompressez le fichier ZIP.
2. Ouvrez le dossier `pricefinder-v02` dans un terminal.
3. Exécutez :

```bash
npm install
npm run dev
```

4. Ouvrez http://localhost:3000 dans votre navigateur.
5. Pour arrêter le serveur, revenez dans le terminal et appuyez sur `Ctrl + C`.

## Fonctionnalités présentes

- Recherche par nom, marque ou description
- Filtrage par catégorie
- Tri par prix ou nom
- Comparaison des offres avec livraison incluse
- Favoris en mémoire pendant la session
- Interface responsive

## Important

Les prix et vendeurs sont des données de démonstration. Aucune boutique n'est interrogée en direct et aucun lien d'achat réel n'est fourni. La prochaine étape sera de connecter une première source de données autorisée et de stocker les produits et offres dans une base de données.

## Structure

```text
pricefinder-v02/
├── app/
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── public/
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.js
└── README.md
```

# Notepad

Application web de prise de notes construite avec React et Vite. Les notes sont stockées dans le navigateur, sans compte ni serveur.

## Fonctionnalités

- Créer, consulter, modifier et supprimer des notes.
- Enregistrer automatiquement les changements dans le `localStorage`.
- Rechercher dans les titres et le contenu des notes.
- Épingler les notes importantes et choisir leur couleur.
- Parcourir les notes dans une interface en grille, y compris sur mobile.

## Installation et démarrage

```bash
npm install
npm run dev
```

Vite affiche dans le terminal l’adresse locale à ouvrir dans le navigateur.

## Commandes disponibles

| Commande          | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Démarre le serveur de développement.          |
| `npm run build`   | Génère la version de production dans `dist/`. |
| `npm run preview` | Sert localement la version compilée.          |

Pour compiler puis prévisualiser l’application :

```bash
npm run build
npm run preview
```

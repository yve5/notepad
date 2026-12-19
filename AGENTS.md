## 1. Objectif du projet

Développer une application web de prise de notes moderne, intuitive et responsive.

L'application doit permettre de créer, consulter, modifier, organiser, rechercher et supprimer des notes facilement.

L'objectif est de proposer une expérience utilisateur fluide, une interface épurée et une architecture logicielle claire, maintenable et évolutive.

## 2. Stack technique

Utiliser exclusivement les technologies suivantes :

- **ViteJS** : environnement de développement et outil de build.
- **ReactJS** : bibliothèque de développement de l'interface utilisateur.
- **JavaScript** : langage de programmation.
- **Vanilla CSS** : gestion des styles, sans framework CSS.
- **localStorage** : persistance des données directement dans le navigateur.

Ne pas introduire de dépendances ou de bibliothèques supplémentaires sans justification technique.

## 3. Fonctionnalités principales

### Gestion des notes

- Créer une nouvelle note.
- Consulter les notes existantes.
- Modifier le titre et le contenu d'une note.
- Supprimer une note.
- Sauvegarder automatiquement les modifications.

### Organisation des notes

- Afficher les notes sous forme de grille.
- Épingler et désépingler les notes importantes.
- Attribuer une couleur à chaque note.
- Distinguer visuellement les notes épinglées des autres notes.

### Recherche

- Rechercher des notes par mots-clés.
- Effectuer la recherche dans les titres et les contenus.
- Actualiser les résultats au fur et à mesure de la saisie.

### Persistance des données

- Enregistrer les notes dans le `localStorage` du navigateur.
- Restaurer automatiquement les notes au démarrage de l'application.
- Conserver les modifications après un rechargement de la page.
- Gérer correctement les cas où aucune note n'existe.

## 4. Interface utilisateur et expérience utilisateur

Concevoir une interface :

- Moderne, épurée et minimaliste.
- Intuitive et agréable à utiliser.
- Responsive et adaptée aux différentes tailles d'écran.
- Cohérente dans ses couleurs, espacements, typographies et composants.
- Accessible au clavier et respectueuse des bonnes pratiques d'accessibilité.

Prévoir notamment :

- Une navigation claire.
- Une zone de recherche facilement accessible.
- Une interface de création et de modification des notes.
- Une présentation visuelle homogène des notes.
- Des interactions fluides et des retours visuels appropriés.
- Des états vides explicites lorsque cela est nécessaire.

## 5. Architecture et qualité du code

Organiser le projet selon une architecture React claire et modulaire.

Principes à respecter :

- Privilégier des composants réutilisables et spécialisés.
- Séparer la logique métier de la présentation.
- Centraliser la gestion et la persistance des notes.
- Éviter la duplication de code.
- Utiliser des noms de composants, variables et fonctions explicites.
- Privilégier les composants fonctionnels et les Hooks React.
- Éviter les dépendances inutiles entre composants.

## 6. Contraintes techniques

- L'application doit fonctionner entièrement côté client.
- Aucune API backend n'est nécessaire.
- Aucune authentification n'est requise.
- Les données doivent rester stockées localement dans le navigateur.
- L'application doit pouvoir être compilée et exécutée avec les commandes standard de ViteJS.
- Le code doit être compatible avec les versions stables des technologies utilisées.

## 7. Critères de validation

Le développement sera considéré comme terminé lorsque :

1. Toutes les fonctionnalités principales sont opérationnelles.
2. Les notes sont correctement sauvegardées dans le `localStorage`.
3. Les données persistent après rechargement de la page.
4. La recherche fonctionne sur les titres et les contenus.
5. L'épinglage et la gestion des couleurs fonctionnent correctement.
6. L'interface est responsive.
7. Le code est structuré, lisible et maintenable.
8. Le projet se compile sans erreur.

## 8. Consignes de développement

Avant toute modification :

- Examiner la structure existante du projet.
- Vérifier les dépendances déjà installées.
- Respecter les conventions et l'architecture existantes lorsqu'elles sont pertinentes.

Pendant le développement :

- Implémenter les fonctionnalités de manière progressive.
- Privilégier des solutions simples et robustes.
- Éviter toute complexité inutile.
- Ne pas modifier ou supprimer des fichiers sans nécessité.

À la fin du développement :

- Vérifier le bon fonctionnement de l'application.
- Exécuter le build de production.
- Corriger les erreurs éventuelles.
- Fournir un résumé des fonctionnalités développées et des éventuelles limitations.

# 🚴 Vélo ou pas ?

## Présentation du projet

**Vélo ou pas ?** est un site web qui permet de vérifier les conditions météorologiques avant de partir faire une sortie à vélo.

L'objectif est de savoir rapidement si la météo est favorable pour faire du vélo, en fonction de plusieurs critères comme la température, le vent et le risque de pluie.

Ce projet est réalisé dans le cadre d'un exercice de développement utilisant des outils d'intelligence artificielle.

## Fonctionnalités

- Recherche d'une ville.
- Récupération des données météorologiques grâce à une API.
- Affichage de la température.
- Affichage de la vitesse du vent.
- Affichage du risque de pluie.
- Recommandation pour savoir si les conditions sont favorables à une sortie à vélo.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML | Structure du site web |
| CSS | Design et mise en page |
| JavaScript | Fonctionnement et traitement des données |
| Open-Meteo API | Récupération des données météo |

## API utilisée

Le projet utilise l'API **Open-Meteo** pour récupérer les informations météorologiques.

Deux services sont utilisés :

- **Geocoding API** : permet de rechercher une ville et de récupérer ses coordonnées géographiques.
- **Weather API** : permet de récupérer les informations météorologiques à partir de ces coordonnées.

Site officiel : https://open-meteo.com/

## Installation et utilisation

1. Télécharger ou cloner le projet.
2. Ouvrir le dossier dans Visual Studio Code.
3. Ouvrir le fichier `index.html` dans un navigateur ou utiliser Live Server.
4. Saisir le nom d'une ville.
5. Cliquer sur « Vérifier la météo ».

## Organisation des fichiers

```text
velo-ou-pas/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Objectif pédagogique

Ce projet me permet de développer mes compétences en développement web, notamment :

- La création d'une interface avec HTML et CSS.
- La manipulation du DOM avec JavaScript.
- L'utilisation d'une API externe.
- La récupération et le traitement de données au format JSON.
- L'utilisation de l'intelligence artificielle comme outil d'accompagnement dans le développement.

## Auteur

Projet réalisé dans le cadre d'un exercice pédagogique à Ynov Campus Bordeaux.

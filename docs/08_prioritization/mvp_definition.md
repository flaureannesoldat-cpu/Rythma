# MVP — Définition du périmètre

## Objectif

Fournir une version minimale du produit permettant aux utilisateurs de partager et découvrir de la musique via un flux social simple, tout en garantissant l'inscription, la navigation et l'interaction basique.

### Main user flow

1. L'utilisateur arrive sur la page d'accueil (visiteur).
2. L'utilisateur s'inscrit ou se connecte.
3. L'utilisateur accède au feed principal (découverte / posts partagés).
4. L'utilisateur consulte un post et peut : liker, commenter (optionnel), ou visiter la page d'un profil.
5. L'utilisateur publie un post (partage une musique avec titre/artiste).
6. L'utilisateur utilise la page de découverte pour parcourir musique/par filtres basiques (si implémenté dans le scope).

### Essential screens

- Page d'accueil (appel à l'action pour s'inscrire/connexion + aperçu du feed)
- Écran d'inscription / connexion
- Feed principal (liste de posts avec preview musicale et métadonnées)
- Vue d'un post détaillé
- Profil utilisateur (liste des posts et musiques préférées)
- Page de découverte (listing / recherche basique)
- Navigation / header et footer minimaux

## Minimal features

- Authentification utilisateur (inscription / connexion).
- Création et publication de posts.
- Consultation du feed principal et des posts individuels.
- Voir les profils utilisateurs.
- Likes sur les posts.
- Recherche ou page de découverte basique (filtrage très minimal : par genre).
- Navigation entre pages.

## Ce qui est exclu du MVP

- Notifications en temps réel.
- Messagerie privée.
- Filtrage avancé multi-critères.
- Abonnement.
- Écoute intégrée (streaming natif) — on ne stocke pas la musique, seulement des liens.

## Critères d'acceptation

- Un utilisateur peut s'inscrire et se connecter.
- Un utilisateur authentifié peut créer un post et le voir apparaître dans le feed.
- Les autres utilisateurs peuvent voir les posts et les liker.
- La page de découverte permet de lister des musiques / posts selon un critère minimal (ex : mot-clé, genre).

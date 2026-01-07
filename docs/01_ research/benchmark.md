# Benchmark : plateforme de decouverte musicale sociale

## Concept de notre projet / Proposition valeurs

**Headline :** "Aujourd'hui, on tourne tous sur les mêmes sons. Comment permettre aux gens de découvrir de nouvelles musiques grâce au partage et aux interactions entre utilisateurs ?"

**Proposition de valeurs :** Une plateforme permettant aux utilisateurs de partager leur musique, de decouvrir de nouveaux artistes ou de nouvelles musiques grace a des filtres personnalises et des recommendations basees sur ces gouts personnels.

---

## Analyse de la problematique / Analyse du marche

Le marche du streaming musical est domine par quelques acteurs majeurs mais la problematique de la decouverte musicale reste un defi.

- **Problematique identifie** : les algorithmes des plateformes de streaming creent des "bulles de filtres" qui limitent la diversite musicale car elles ne prennent pas de risque de nous proposer des musique hors de notre cercle d'interet, nous sommes lasses au bout d'un moment et avons besoin de renouveaux dans notre playlist personnelle.

- **Opportunite a la problematique identifie** : les utilisateurs recherchent des alternatives aux recommendations algorithmiques impersonnelles.

---

## Analyse des concurrents

### 1. Last.FM

Une plateforme sociale de decouverte musicale avec scrobbling, elle a ete cree en 2002 aux United Kingdom.

**Les points forts :**
- Pionner du tracking automatiques des ecoutes (scrobbling)
- Recommendations basees sur l'historique des ecoutes
- Graphiques et statistiques detaillees (selon le screenshot de wikipedia)

**Les points faibles :**
- Interface devient de moins en moins moderne
- Moins de fonctionnalites sociales modernes
- Fonctionnalites dependante aux plateformes comme Spotify et Apple Music

**Le modele economique :** Freemium et Premium (version gratuite + version payante sous forme d'abonnement)

### 2. MusicBoard

Une plateforme et une application type TripAdvisor pour les critiques et les recommendations musicales.

**Les points forts :**
- Interface moderne
- Systeme des critiques authentiques car par la communaute
- Playlistes collaboratives
- Decouverte via les playlists tendances et avis des utilisateurs

**Les points faibles :**
- Entreprise et applications recent
- Communaute encore peu presente, vu via reddit
- Manque de visibilite
- Fonctionnalite dependante aux plateformes comme Spotify et Apple Music

**Le modele economique :** Freemium et Premium (version gratuite + version payante sous forme d'abonnement)

### 3. RateYourMusic (RYM)

Une plateforme sociale ayant un catalogue pour les musiques ainsi que les films.

**Les points forts :**
- Base de donnees avec presque 2 000 000 d'artistes, 3 600 000 commentaires et plus de 164 000 000 d'avis.
- Communaute de passionnes tres engagee
- Systeme de listes et commentaires detaillees (un peu trop des fois)

**Les points faibles :**
- Design peu moderne (le scroll sur mobile est trop long)
- Site difficile de prise en main au debut
- Pas d'integration de streaming native
- Beaucoup de pub

**Le modele economique :** Freemium et Don (version gratuite)

### 4. Spotify

**Les fonctionnalites sociales :**
- Blend : playlists fusionnant les gouts de 2-10 amis (mise a jour quotidienne)
- Jam : ecoute collaborative en temps reel (en personne ou a distance)
- Partage de Canvas : visuels animes sur les Stories Instagram/Snapchat

**Les points forts :**
- Integration native avec l'audio directement, donc la meme plateforme utilise pour ecouter la musique
- Grande masse d'utilisateurs 500 000 000+
- Fonctionnalites collaboratives multiples

**Les points faibles :**
- Fonctionnalites sociales peu mises en avant
- Commaunaute de decouverte non presente (cependant je vois beaucoup de partage de playlist via Youtube)
- Algorithme dominant pour les suggestions de musiques, donc impression de tourner en rond

### 5. Apple Music

**Les fonctionnalites sociales :**
- Suivre des amis et voir ce qu'ils ecoutent
- Partage de playlist publique
- Integration SharePlay (Facetime)

**Les points forts :**
- Integration avec l'ecosysteme Apple
- Qualite audio

**Les points faibles :**
- Fonctionnalites sociales limitees
- Commaunaute de decouverte non presente
- Moins social

---

## Analyse des fonctionnalites

| Fonctionnalites              | Last.FM | MusicBoard | RateYourMusic (RYM) | Spotify | Apple Music | Notre projet |
|------------------------------|---------|------------|---------------------|---------|-------------|--------------|
| **Tracking**                 | ✅       | ❌         | ❌                  | ✅      | ✅           | ?            |
| **Recommendatons sociales**  | ✅       | ✅         | ⚠️                  | ⚠️      | ⚠️           | ✅            |
| **Playlists collaboratives** | ❌       | ✅         | ❌                  | ✅      | ✅           | ?            |
| **Systeme de notations**     | ✅       | ✅         | ✅                  | ❌      | ❌           | ?            |
| **Filtres avances**          | ⚠️       | ⚠️         | ✅                  | ❌      | ❌           | ✅            |
| **Ecoute integree**          | ❌       | ❌         | ❌                  | ✅      | ✅           | ?            |
| **Communaute active**        | ⚠️       | ❌         | ✅                  | ⚠️      | ⚠️           | ?            |
| **Interface moderne**        | ❌       | ✅         | ❌                  | ✅      | ✅           | ?            |
| **Decouverte par filtre**    | ⚠️       | ⚠️         | ⚠️                  | ❌      | ❌           | ✅            |

---

## Analyse des opportunites 

### 1. Les fonctionnalites manquantes
- Systeme de filtre accessible
- Vraie decouverte sociale autre que des tops 50 algorithmiques

### 2. Les avantages potentiels compare a la concurrence
- **Filtres intelligents et accessibles**
    - Genre, sous genre, humeur, annee, instrument
    - Interface intuitive
    - Combinaison de filtre et sauvegarde 
- **Recommendation sociale et algorithmique**
    - Base sur les partages et les likes des utilisateurs similaires
    - Transparence sur l'origine des recommendations et possibilite de choisir entre recommendations sociale et recommendations algorithmique
- **Compatibilite**
    - S'integre avec Spotify, Apple Music et Deezer 
    - Focus sur la decouverte et non forcement l'ecoute car les plateformes existe deja
    - Recompense pour les personnes qui partage beaucoup

### 3. Les defis a venir
- Ne pas heberger de musique mais plutot linke vers Spotify ou Apple Music
- Utiliser les APIs officielle (Spotify Web API, Apple Music API)
- Positionner commme outils de decouverte

# Benchmark : plateforme de découverte musicale sociale

## Concept de notre projet / Proposition valeurs

**Headline :** "Aujourd'hui, on tourne tous sur les mêmes sons. Comment permettre aux gens de découvrir de nouvelles musiques grâce au partage et aux interactions entre utilisateurs ?"

**Proposition de valeurs :** Une plateforme permettant aux utilisateurs de partager leur musique, de découvrir de nouveaux artistes ou de nouvelles musiques grâce à des filtres personnalisés et des recommandations basées sur ces goûts personnels.

---

## Analyse de la problématique / Analyse du marché

Le marché du streaming musical est dominé par quelques acteurs majeurs, mais la problématique de la découverte musicale reste un défi.

### **Problématique identifiée**

Les algorithmes de recommandation des plateformes de streaming tendent à renforcer des bulles de filtres, en proposant majoritairement des contenus proches des habitudes d'écoute existantes. Cette logique d'optimisation de la rétention limite la prise de risque et réduit la diversité musicale perçue par les utilisateurs, générant à terme une lassitude et une impression de "tourner en rond" dans leurs playlists.

**Source :** Music Business Worldwide, 2023 ([lien](https://www.musicbusinessworldwide.com/there-are-now-more-than-200m-tracks-on-audio-streaming-services-nearly-100m-of-them-attracted-no-more-than-10-plays-each/?utm_source=chatgpt.com))

### **Limites des données existantes**

À ce jour, aucune plateforme musicale majeure (Spotify, Apple Music, Deezer, YouTube Music) ne publie de données agrégées et vérifiables indiquant :
- le nombre moyen de nouvelles musiques écoutées par utilisateur,
- que ce soit sur une base mensuelle ou annuelle.

Les plateformes proposent uniquement des statistiques personnalisées (Spotify Wrapped, Apple Music Replay), sans fournir de moyennes globales publiques. Le projet ne cherche donc pas à optimiser un volume chiffré de découvertes, mais à répondre à un problème qualitatif de découvrabilité musicale, largement documenté dans l'industrie.

### **Saturation des catalogues**

Chaque jour, environ **100 000 à 120 000 nouveaux titres** sont mis en ligne sur les plateformes de streaming musical. En 2023 :
- **Spotify** : plus de 200 millions de titres disponibles
- **Deezer** : environ 90 millions de titres
- **Apple Music** : environ 100 millions de titres

**Source :** Music Business Worldwide, 2023 ([lien](https://www.musicbusinessworldwide.com/there-are-now-more-than-200m-tracks-on-audio-streaming-services-nearly-100m-of-them-attracted-no-more-than-10-plays-each/?utm_source=chatgpt.com))

Cette croissance extrêmement rapide des catalogues rend la découverte manuelle ou algorithmique de plus en plus complexe pour les utilisateurs. Face à cette abondance de contenus, les systèmes de recommandation privilégient souvent des choix "sûrs" et populaires, ce qui limite mécaniquement l'exposition aux nouveautés et renforce les phénomènes de concentration de l'écoute.

### **Opportunité à la problématique identifiée**

Plusieurs études et enquêtes sectorielles montrent que la découverte musicale ne repose pas uniquement sur les algorithmes. Par exemple, une enquête menée auprès d'auditeurs fortement engagés indique qu'environ un tiers des répondants (≈ **32 %**) déclarent découvrir de nouvelles musiques via les réseaux sociaux ou le bouche-à-oreille, c'est-à-dire par des échanges entre individus plutôt que par des recommandations automatisées.

Ces résultats suggèrent qu'une part significative des utilisateurs valorise des modes de découverte sociaux et humains, complémentaires aux systèmes algorithmiques.

**Source :** IMM, 2025 ([lien](https://www.metiersdelamusique.com/blog/enquete/synthese-accros-musique-2025/))

**Autres chiffres clés :**
- **Spotify** : 500 millions d'utilisateurs actifs ([Statista, 2025](https://www.statista.com/statistics/244995/number-of-active-spotify-users/))
- **Apple Music** : 100 millions d'utilisateurs actifs ([Statista, 2023](https://www.statista.com/statistics/1102317/apple-music-paid-subscriber-base/))
- **Durée d'écoute moyenne Spotify** : ≈40 heures par mois ([Statista, 2024](https://www.statista.com/statistics/1100723/spotify-average-listening-time-per-user/))
- **Spotify Blend** : jusqu'à 10 amis par playlist collaborative ([Spotify Newsroom, 2024](https://newsroom.spotify.com/))

---

## Analyse des concurrents

### **1. Last.FM**

Plateforme sociale de découverte musicale avec scrobbling, créée en 2002 au Royaume-Uni.

**Points forts :**
- Pionnier du tracking automatique des écoutes (scrobbling)
- Recommandations basées sur l'historique des écoutes
- Graphiques et statistiques détaillées

**Points faibles :**
- Interface vieillissante et de moins en moins moderne
- Fonctionnalités sociales modernes limitées
- Dépendance aux plateformes externes comme Spotify et Apple Music

**Modèle économique :** Freemium et Premium (version gratuite + version payante sous forme d'abonnement)

### **2. MusicBoard**

Application type TripAdvisor pour les critiques et les recommandations musicales.

**Points forts :**
- Interface moderne
- Système de critiques authentiques par la communauté
- Playlists collaboratives
- Découverte via les playlists tendances et avis des utilisateurs

**Points faibles :**
- Entreprise et application récentes
- Communauté encore peu présente (vu via Reddit)
- Manque de visibilité
- Dépendance aux plateformes comme Spotify et Apple Music

**Modèle économique :** Freemium et Premium (version gratuite + version payante sous forme d'abonnement)

### **3. RateYourMusic (RYM)**

Plateforme sociale avec un catalogue pour les musiques ainsi que les films.

**Points forts :**
- Base de données très large : presque 2 000 000 d'artistes, 3 600 000 commentaires et plus de 164 000 000 d'avis
- Communauté de passionnés très engagée
- Système de listes et commentaires détaillés (un peu trop parfois)

**Points faibles :**
- Design peu moderne (le scroll sur mobile est trop long)
- Site difficile de prise en main au début
- Pas d'intégration de streaming native
- Beaucoup de publicité

**Modèle économique :** Freemium + dons (version gratuite)

### **4. Spotify**

**Fonctionnalités sociales :**
- Blend : playlists fusionnant les goûts de 2-10 amis (mise à jour quotidienne)
- Jam : écoute collaborative en temps réel (en personne ou à distance)
- Partage de Canvas : visuels animés sur les Stories Instagram/Snapchat

**Points forts :**
- Intégration native avec l'audio directement, donc la même plateforme utilisée pour écouter la musique
- Grande masse d'utilisateurs : plus de 500 000 000
- Fonctionnalités collaboratives multiples

**Points faibles :**
- Fonctionnalités sociales peu mises en avant
- Communauté de découverte non présente (cependant, beaucoup de partages de playlists via YouTube)
- Algorithme dominant pour les suggestions de musiques, donc impression de tourner en rond

### **5. Apple Music**

**Fonctionnalités sociales :**
- Suivre des amis et voir ce qu'ils écoutent
- Partage de playlists publiques
- Intégration SharePlay (FaceTime)

**Points forts :**
- Intégration avec l'écosystème Apple
- Qualité audio supérieure

**Points faibles :**
- Fonctionnalités sociales limitées
- Communauté de découverte non présente
- Moins social que les concurrents

### **6. Swipefy**

**Fonctionnalités sociales :**
- Possibilité de mettre des commentaires sur les musiques
- Système de follow pour voir les playlists/likes de nos amis

**Points forts :**
- Algorithme de recommandation de musique par type
- Énorme quantité de musiques différentes
- Facilité d'ajout sur l'application d'écoute musicale principale

**Points faibles :**
- Fonctionnalités sociales limitées
- Communauté de découverte non présente
- Moins social que les plateformes dédiées

---

## Analyse des fonctionnalités

| Fonctionnalités               | Last.FM | MusicBoard | RateYourMusic (RYM) | Spotify | Apple Music | Swipefy | Notre projet |
|-------------------------------|---------|------------|---------------------|---------|-------------|---------|--------------|
| **Tracking**                  | ✅       | ❌         | ❌                  | ✅      | ✅           | ✅       | ?            |
| **Recommandations sociales**  | ✅       | ✅         | ⚠️                  | ⚠️      | ⚠️           | ⚠️       | ✅            |
| **Playlists collaboratives**  | ❌       | ✅         | ❌                  | ✅      | ✅           | ❌       | ?            |
| **Système de notations**      | ✅       | ✅         | ✅                  | ❌      | ❌           | ❌       | ?            |
| **Filtres avancés**           | ⚠️       | ⚠️         | ✅                  | ❌      | ❌           | ✅       | ✅            |
| **Écoute intégrée**           | ❌       | ❌         | ❌                  | ✅      | ✅           | ⚠️       | ?            |
| **Communauté active**         | ⚠️       | ❌         | ✅                  | ⚠️      | ⚠️           | ⚠️       | ?            |
| **Interface moderne**         | ❌       | ✅         | ❌                  | ✅      | ✅           | ✅       | ?            |
| **Découverte par filtre**     | ⚠️       | ⚠️         | ⚠️                  | ❌      | ❌           | ✅       | ✅            |

---

## Analyse des opportunités

### **1. Fonctionnalités manquantes**
- Système de filtres accessibles et intuitifs
- Vraie découverte sociale autre que des tops 50 algorithmiques

### **2. Avantages potentiels par rapport à la concurrence**
- **Filtres intelligents et accessibles**
    - Genre, sous-genre, humeur, année, instrument
    - Interface intuitive et facile à prendre en main
    - Combinaison de filtres et sauvegarde des recherches
- **Recommandations sociales et algorithmiques**
    - Basées sur les partages et les likes des utilisateurs similaires
    - Transparence sur l'origine des recommandations
    - Possibilité de choisir entre recommandations sociales et recommandations algorithmiques
- **Compatibilité**
    - S'intègre avec Spotify, Apple Music et Deezer
    - Focus sur la découverte et non forcément l'écoute car les plateformes existent déjà
    - Récompense pour les personnes qui partagent beaucoup

### **3. Défis à venir**
- Ne pas héberger de musique mais plutôt créer des liens vers Spotify ou Apple Music
- Utiliser les API officielles (Spotify Web API, Apple Music API)
- Se positionner comme outil de découverte complémentaire aux plateformes d'écoute

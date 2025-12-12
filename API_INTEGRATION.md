# Intégration API Backend - Tawssil

## 📋 Vue d'ensemble

Cette application React est maintenant connectée au backend Laravel pour le suivi dynamique des colis. Les composants affichent les données en temps réel provenant de l'API.

## 🔧 Configuration

### 1. Variables d'environnement

Créez un fichier `.env` à la racine du projet avec l'URL de votre API :

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Pour la production, modifiez cette URL pour pointer vers votre serveur de production.

### 2. Installation des dépendances

```bash
npm install
```

Les dépendances incluent maintenant `axios` pour les appels API.

## 📁 Structure des fichiers

```
src/
├── services/
│   ├── api.ts              # Configuration axios et intercepteurs
│   └── trackingService.ts  # Service pour les appels API de suivi
├── components/
│   ├── TrackingResults.tsx # Affichage des résultats de suivi (mis à jour)
│   ├── TrackingMap.tsx     # Carte avec position GPS dynamique (mis à jour)
│   └── TrackingInfo.tsx    # Informations détaillées (mis à jour)
```

## 🔌 Services API

### `api.ts`
Configure l'instance axios avec :
- Base URL de l'API
- Intercepteurs pour ajouter le token d'authentification
- Gestion automatique des erreurs 401 (non authentifié)

### `trackingService.ts`
Fournit les méthodes suivantes :

#### Méthodes disponibles

```typescript
// Récupérer toutes les livraisons
getAllLivraisons(): Promise<Livraison[]>

// Récupérer une livraison par ID
getLivraisonById(id: string): Promise<Livraison>

// Récupérer les livraisons d'un client
getLivraisonsByClient(clientId: string): Promise<Livraison[]>

// Récupérer les livraisons d'un livreur
getLivraisonsByLivreur(livreurId: string): Promise<Livraison[]>

// Récupérer toutes les livraisons en cours
getLivraisonsEnCours(): Promise<Livraison[]>

// Récupérer les livraisons en cours d'un client
getLivraisonsClientEnCours(clientId: string): Promise<Livraison[]>

// Récupérer les livraisons en cours d'un livreur
getLivraisonsLivreurEnCours(livreurId: string): Promise<Livraison[]>

// Récupérer les statistiques d'un client
getStatistiquesClient(clientId: string): Promise<LivraisonStats>

// Récupérer les statistiques d'un livreur
getStatistiquesLivreur(livreurId: string): Promise<LivraisonStats>

// Mettre à jour le statut d'une livraison
updateStatus(id: string, status: Status): Promise<Livraison>

// Assigner un livreur
assignLivreur(id: string, livreurId: string, type: 1 | 2): Promise<Livraison>

// Rechercher par code de suivi
searchByTrackingCode(trackingCode: string): Promise<Livraison | null>
```

## 📊 Types de données

### Statuts de livraison
```typescript
type Status = 
  | 'en_attente'
  | 'prise_en_charge_ramassage'
  | 'ramasse'
  | 'en_transit'
  | 'prise_en_charge_livraison'
  | 'livre'
  | 'annule'
```

### Interface Livraison
```typescript
interface Livraison {
  id: string
  status: Status
  date_ramassage?: string
  date_livraison?: string
  code_pin?: string
  client?: User
  destinataire?: User
  livreur_distributeur?: User
  livreur_ramasseur?: User
  demande_livraison: DemandeLivraison
  commentaires?: Commentaire[]
  bordereau?: any
}
```

## 🎨 Composants mis à jour

### TrackingResults
- Récupère automatiquement les données de livraison via l'API
- Affiche un loader pendant le chargement
- Gère les erreurs et affiche un message si le colis n'est pas trouvé
- Transmet les données aux composants enfants

### TrackingMap
- Affiche la position GPS du livreur actif (ramasseur ou distributeur)
- Utilise les coordonnées GPS du livreur si disponibles
- Affiche la ville de destination
- Fallback vers Casablanca si pas de position GPS

### TrackingInfo
- Affiche le statut actuel avec couleurs dynamiques
- Calcule et affiche la progression (0-100%)
- Affiche les dates de ramassage et livraison
- Affiche les détails du colis (poids, type, origine, destination)
- Affiche les adresses complètes
- Affiche les informations du destinataire

## 🚀 Utilisation

### Rechercher un colis

L'utilisateur entre un code de suivi (ID de livraison ou code PIN) dans le formulaire. Le système :

1. Recherche d'abord par ID de livraison
2. Si non trouvé, recherche parmi tous les codes PIN
3. Affiche les résultats avec toutes les informations

### Exemple d'utilisation du service

```typescript
import trackingService from './services/trackingService';

// Rechercher un colis
const livraison = await trackingService.searchByTrackingCode('CODE123');

// Récupérer les statistiques d'un client
const stats = await trackingService.getStatistiquesClient('client-id');

// Mettre à jour le statut
await trackingService.updateStatus('livraison-id', 'en_transit');
```

## 🔐 Authentification

Si votre API nécessite une authentification :

1. Après connexion, stockez le token dans localStorage :
```typescript
localStorage.setItem('auth_token', token);
```

2. Le service API ajoutera automatiquement le token dans les headers :
```
Authorization: Bearer {token}
```

3. Si le token expire (401), il sera automatiquement supprimé

## 🌐 Endpoints utilisés

```
GET    /livraisons                              # Toutes les livraisons
GET    /livraisons/{id}                         # Une livraison
GET    /livraisons/getByClient/{id}             # Livraisons d'un client
GET    /livraisons/getByLivreur/{id}            # Livraisons d'un livreur
GET    /livraisons/en-cours                     # Toutes en cours
GET    /livraisons/client/{id}/en-cours         # En cours (client)
GET    /livraisons/livreur/{id}/en-cours        # En cours (livreur)
GET    /livraisons/{id}/statistiques            # Stats client
GET    /livraisons/{id}/statistiques/livreur    # Stats livreur
PATCH  /livraisons/{id}/status                  # Maj statut
PATCH  /livraisons/{id}/assign-livreur          # Assigner livreur
```

## 🐛 Gestion des erreurs

Le service gère automatiquement :
- Erreurs réseau
- Timeouts (10 secondes)
- Erreurs 401 (token expiré)
- Erreurs 404 (ressource non trouvée)

Les erreurs sont loggées dans la console et un message approprié est affiché à l'utilisateur.

## 📱 Fonctionnalités en temps réel

### Position GPS du livreur
Si le livreur a activé le GPS et que ses coordonnées sont envoyées au backend :
- La carte affiche sa position exacte
- Les coordonnées sont mises à jour lors du rechargement

### Progression dynamique
La barre de progression est calculée automatiquement selon le statut :
- En attente : 10%
- Prise en charge ramassage : 25%
- Ramassé : 40%
- En transit : 60%
- Prise en charge livraison : 80%
- Livré : 100%

## 🔄 Actualisation des données

Pour actualiser les données automatiquement toutes les X secondes :

```typescript
useEffect(() => {
  const interval = setInterval(() => {
    // Recharger les données
    fetchLivraisonData();
  }, 30000); // Toutes les 30 secondes

  return () => clearInterval(interval);
}, []);
```

## 🛠️ Développement

### Démarrer le serveur de développement
```bash
npm run dev
```

### Build pour la production
```bash
npm run build
```

## 📞 Support

Pour toute question ou problème, contactez l'équipe de développement.

## 🔜 Améliorations futures

- [ ] WebSocket pour les mises à jour en temps réel
- [ ] Notifications push
- [ ] Historique détaillé avec timestamps
- [ ] Signature électronique à la livraison
- [ ] Photos de preuve de livraison
- [ ] Chat avec le livreur

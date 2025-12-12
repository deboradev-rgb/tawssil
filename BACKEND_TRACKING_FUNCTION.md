# 📦 Fonction de Suivi par Code Label

## ✅ Modifications à apporter au Backend Laravel

### 1️⃣ Ajouter la fonction dans `LivraisonController.php`

Ajoutez cette méthode dans votre classe `LivraisonController` :

```php
/**
 * Suivre une livraison par le code label du colis.
 */
public function trackByColisLabel($colis_label): JsonResponse
{
    try {
        // Rechercher le colis par son code label
        $colis = \App\Models\Colis::where('colis_label', $colis_label)->first();

        if (!$colis) {
            return response()->json([
                'success' => false,
                'message' => 'Colis introuvable avec ce code de suivi',
            ], 404);
        }

        // Récupérer la demande de livraison associée au colis
        $demandeLivraison = DemandeLivraison::whereHas('colis', function($query) use ($colis) {
            $query->where('colis_id', $colis->id);
        })->first();

        if (!$demandeLivraison) {
            return response()->json([
                'success' => false,
                'message' => 'Aucune demande de livraison trouvée pour ce colis',
            ], 404);
        }

        // Récupérer la livraison associée à la demande
        $livraison = Livraison::where('demande_livraisons_id', $demandeLivraison->id)->first();

        if (!$livraison) {
            return response()->json([
                'success' => false,
                'message' => 'Aucune livraison en cours pour ce colis',
            ], 404);
        }

        // Retourner les informations complètes de la livraison
        return response()->json([
            'id' => $livraison->id,
            'client_id' => $livraison->client_id,
            'demande_livraisons_id' => $livraison->demande_livraisons_id,
            'livreur_distributeur_id' => $livraison->livreur_distributeur_id,
            'livreur_ramasseur_id' => $livraison->livreur_ramasseur_id,
            'bordereau_id' => $livraison->bordereau_id,
            'code_pin' => $livraison->code_pin,
            'date_ramassage' => $livraison->date_ramassage,
            'date_livraison' => $livraison->date_livraison,
            'status' => $livraison->status,
            'livreur_distributeur' => $livraison->livreurDistributeur?->user,
            'livreur_ramasseur' => $livraison->livreurRamasseur?->user,
            'demande_livraison' => $livraison->demandeLivraison->load([
                'client',
                'destinataire',
                'colis',
            ]),
            'destinataire' => $livraison->demandeLivraison->destinataire?->user,
            'client' => $livraison->client?->user,
            'commentaires' => $livraison->commentaires,
            'bordereau' => $livraison->bordereau_id ? $livraison->bordereau : null,
            'colis' => $colis, // Informations du colis recherché
        ], 200);

    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Erreur lors de la recherche de la livraison',
            'error' => $e->getMessage(),
        ], 500);
    }
}
```

### 2️⃣ Ajouter la route dans `routes/api.php`

#### Option A : Route PUBLIQUE (Recommandé)
Permet à n'importe qui de suivre un colis avec le code :

```php
// Route publique pour le suivi de colis
Route::get('/livraisons/track/{colis_label}', [LivraisonController::class, 'trackByColisLabel']);
```

#### Option B : Route PROTÉGÉE
Nécessite une authentification :

```php
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/livraisons/track/{colis_label}', [LivraisonController::class, 'trackByColisLabel']);
    // ... autres routes protégées
});
```

### 3️⃣ Vérifier les relations dans les modèles

#### Modèle `Colis.php`
Assurez-vous que le modèle Colis existe avec ces propriétés :

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Colis extends Model
{
    protected $table = 'colis';
    
    protected $fillable = [
        'colis_type',
        'colis_label',
        'colis_photo',
        'colis_photo_url',
        'colis_description',
        'poids',
        'hauteur',
        'largeur',
    ];

    // Relation avec DemandeLivraison (si applicable)
    public function demandeLivraison()
    {
        return $this->belongsTo(DemandeLivraison::class, 'demande_livraison_id');
    }
}
```

#### Modèle `DemandeLivraison.php`
Vérifiez la relation avec Colis :

```php
public function colis()
{
    return $this->hasMany(Colis::class, 'demande_livraison_id');
    // OU si c'est une relation pivot:
    // return $this->belongsToMany(Colis::class, 'demande_colis');
}
```

## 🧪 Test de la Route

### Test avec Postman/Insomnia

```
GET https://api.tawssilgo.com/api/livraisons/track/TW123456789
```

### Réponse attendue (200 OK)

```json
{
  "id": "uuid-123",
  "status": "en_transit",
  "date_ramassage": "2025-12-05",
  "date_livraison": "2025-12-07",
  "client": {
    "nom": "Doe",
    "prenom": "John",
    "email": "john@example.com"
  },
  "destinataire": {
    "nom": "Smith",
    "prenom": "Jane",
    "telephone": "+221 77 123 45 67"
  },
  "livreur_distributeur": {
    "nom": "Diallo",
    "prenom": "Mamadou",
    "latitude": 14.6937,
    "longitude": -17.4441
  },
  "colis": {
    "colis_label": "TW123456789",
    "colis_type": "Standard",
    "poids": 2.5,
    "description": "Colis fragile"
  }
}
```

### Réponse erreur (404 Not Found)

```json
{
  "success": false,
  "message": "Colis introuvable avec ce code de suivi"
}
```

## 📱 Frontend - Intégration Déjà Faite

✅ Le frontend est déjà configuré pour utiliser cette route :

```typescript
// src/services/trackingService.ts
async searchByTrackingCode(trackingCode: string): Promise<Livraison> {
  const response = await api.get(`/livraisons/track/${trackingCode}`);
  return response.data;
}
```

## 🔐 Configuration CORS (Important !)

Dans `config/cors.php`, assurez-vous d'autoriser le domaine frontend :

```php
'paths' => ['api/*'],
'allowed_origins' => [
    'http://localhost:5174',
    'http://localhost:5173',
    'https://votre-domaine-frontend.com'
],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
'supports_credentials' => true,
```

## 🎯 Flux Utilisateur Complet

```
1. Utilisateur clique "Suivre colis"
   ↓
2. Si non authentifié → LoginPage
   ↓
3. Après connexion → TrackingCodeInput
   ↓
4. Utilisateur saisit "TW123456789"
   ↓
5. Frontend appelle GET /api/livraisons/track/TW123456789
   ↓
6. Backend cherche le colis par colis_label
   ↓
7. Backend retourne toutes les infos de la livraison
   ↓
8. Frontend affiche TrackingResults avec:
   - Status de la livraison
   - Position du livreur sur la carte
   - Historique des étapes
   - Informations destinataire
```

## ⚠️ Points de Vigilance

1. **Index sur `colis_label`** : Vérifiez qu'il y a un index sur la colonne `colis_label` pour optimiser les recherches
   ```sql
   CREATE INDEX idx_colis_label ON colis(colis_label);
   ```

2. **Unicité du `colis_label`** : Assurez-vous que chaque colis a un code unique
   ```php
   // Dans la migration
   $table->string('colis_label')->unique();
   ```

3. **Relation Colis ↔ DemandeLivraison** : Adaptez la requête `whereHas` selon votre structure de base de données

## ✅ Checklist Finale

- [ ] Fonction `trackByColisLabel()` ajoutée dans `LivraisonController.php`
- [ ] Route ajoutée dans `routes/api.php`
- [ ] CORS configuré pour autoriser le frontend
- [ ] Index sur `colis_label` créé
- [ ] Relations Eloquent vérifiées
- [ ] Test de la route avec Postman
- [ ] Test du flux complet sur le frontend

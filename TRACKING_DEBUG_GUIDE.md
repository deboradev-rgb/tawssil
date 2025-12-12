# 🔍 Guide de Débogage - Recherche de Colis

## Erreur Actuelle
```json
{"success":false,"message":"Livraison introuvable"}
```

## 🎯 Checklist de Vérification

### 1️⃣ Vérifier que le colis existe dans la base de données

Connectez-vous à votre base de données et exécutez :

```sql
SELECT * FROM colis WHERE colis_label = 'VOTRE_CODE_TEST';
```

**Résultats attendus :**
- Si **AUCUN résultat** → Le code n'existe pas, créez un colis de test
- Si **UN résultat** → Notez l'ID du colis pour l'étape suivante

### 2️⃣ Vérifier la structure de la table Colis

```sql
DESCRIBE colis;
```

**Vérifiez si la colonne existe :**
- ✅ `demande_livraison_id` → Relation directe
- ❌ Pas de `demande_livraison_id` → Relation via table pivot

### 3️⃣ Si table pivot, vérifier la table de liaison

```sql
-- Chercher les tables qui lient colis et demandes_livraison
SHOW TABLES LIKE '%colis%';
SHOW TABLES LIKE '%demande%';

-- Exemple : demande_colis ou colis_demande_livraison
SELECT * FROM demande_colis LIMIT 5;
```

### 4️⃣ Vérifier qu'une DemandeLivraison existe pour ce colis

```sql
-- Si relation directe
SELECT dl.* 
FROM demandes_livraison dl
JOIN colis c ON c.demande_livraison_id = dl.id
WHERE c.colis_label = 'VOTRE_CODE_TEST';

-- Si table pivot (ajustez le nom de la table)
SELECT dl.* 
FROM demandes_livraison dl
JOIN demande_colis dc ON dc.demande_livraison_id = dl.id
JOIN colis c ON c.id = dc.colis_id
WHERE c.colis_label = 'VOTRE_CODE_TEST';
```

### 5️⃣ Vérifier qu'une Livraison existe pour cette demande

```sql
SELECT l.* 
FROM livraisons l
WHERE l.demande_livraisons_id = 'ID_DE_LA_DEMANDE_TROUVEE_PRECEDEMMENT';
```

## 🛠️ Modèles Laravel à Vérifier

### Modèle `Colis.php`

Vérifiez que la relation est bien définie :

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
        'colis_description',
        'poids',
        'hauteur',
        'largeur',
        'demande_livraison_id', // Si relation directe
    ];

    // OPTION 1 : Si relation directe (colis.demande_livraison_id existe)
    public function demandeLivraison()
    {
        return $this->belongsTo(DemandeLivraison::class, 'demande_livraison_id');
    }

    // OPTION 2 : Si table pivot (demande_colis)
    // Pas de relation ici, elle est dans DemandeLivraison
}
```

### Modèle `DemandeLivraison.php`

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DemandeLivraison extends Model
{
    protected $table = 'demandes_livraison';

    // OPTION 1 : Si relation directe
    public function colis()
    {
        return $this->hasMany(Colis::class, 'demande_livraison_id');
    }

    // OPTION 2 : Si table pivot
    public function colis()
    {
        return $this->belongsToMany(
            Colis::class,
            'demande_colis',        // Nom de la table pivot
            'demande_livraison_id', // Clé étrangère vers demandes_livraison
            'colis_id'              // Clé étrangère vers colis
        );
    }
}
```

## 🧪 Tests avec Postman

### Test 1 : Vérifier qu'un colis existe

```http
GET https://api.tawssilgo.com/api/livraisons/track/TW123456789
Authorization: Bearer VOTRE_TOKEN
```

**Réponses possibles :**

❌ **404 - Colis introuvable**
```json
{
  "success": false,
  "message": "Colis introuvable avec ce code de suivi"
}
```
→ Le `colis_label` n'existe pas dans la table `colis`

❌ **404 - Demande introuvable**
```json
{
  "success": false,
  "message": "Aucune demande de livraison trouvée pour ce colis"
}
```
→ Le colis existe mais n'est pas lié à une `DemandeLivraison`

❌ **404 - Livraison introuvable**
```json
{
  "success": false,
  "message": "Aucune livraison en cours pour ce colis"
}
```
→ La demande existe mais aucune `Livraison` n'a été créée

✅ **200 - Succès**
```json
{
  "id": "uuid-123",
  "status": "en_transit",
  "colis": {
    "colis_label": "TW123456789",
    "colis_type": "Standard"
  }
}
```

## 📊 Créer des Données de Test

Si vous n'avez pas de données, créez-les :

```sql
-- 1. Créer une demande de livraison
INSERT INTO demandes_livraison (id, client_id, created_at, updated_at)
VALUES (UUID(), 'ID_CLIENT', NOW(), NOW());

-- 2. Créer un colis
INSERT INTO colis (id, colis_label, colis_type, demande_livraison_id, created_at, updated_at)
VALUES (UUID(), 'TW999TEST', 'Standard', 'ID_DEMANDE_PRECEDENTE', NOW(), NOW());

-- 3. Créer une livraison
INSERT INTO livraisons (id, client_id, demande_livraisons_id, status, code_pin, created_at, updated_at)
VALUES (UUID(), 'ID_CLIENT', 'ID_DEMANDE_PRECEDENTE', 'en_attente', '1234', NOW(), NOW());
```

## 🔧 Vérifier les Logs Laravel

Dans votre terminal backend, surveillez les logs :

```bash
tail -f storage/logs/laravel.log
```

Avec la fonction corrigée, vous verrez :
```
[2025-12-05 10:00:00] local.INFO: Recherche colis avec label: TW123456789
[2025-12-05 10:00:00] local.INFO: Colis trouvé, ID: abc-123
[2025-12-05 10:00:00] local.INFO: Demande livraison trouvée, ID: def-456
[2025-12-05 10:00:00] local.INFO: Livraison trouvée, ID: ghi-789
```

## 🎯 Solution Rapide

Si vous voulez juste que ça fonctionne rapidement, utilisez cette version simplifiée :

```php
public function trackByColisLabel($colis_label): JsonResponse
{
    try {
        // Recherche directe via JOIN
        $livraison = Livraison::whereHas('demandeLivraison.colis', function($query) use ($colis_label) {
            $query->where('colis_label', $colis_label);
        })->with([
            'livreurDistributeur.user',
            'livreurRamasseur.user',
            'demandeLivraison.client',
            'demandeLivraison.destinataire.user',
            'demandeLivraison.colis',
            'client.user',
            'commentaires',
            'bordereau'
        ])->first();

        if (!$livraison) {
            return response()->json([
                'success' => false,
                'message' => 'Livraison introuvable'
            ], 404);
        }

        return response()->json([
            'id' => $livraison->id,
            'status' => $livraison->status,
            'date_ramassage' => $livraison->date_ramassage,
            'date_livraison' => $livraison->date_livraison,
            'code_pin' => $livraison->code_pin,
            'livreur_distributeur' => $livraison->livreurDistributeur?->user,
            'livreur_ramasseur' => $livraison->livreurRamasseur?->user,
            'client' => $livraison->client?->user,
            'destinataire' => $livraison->demandeLivraison->destinataire?->user,
            'demande_livraison' => $livraison->demandeLivraison,
            'commentaires' => $livraison->commentaires,
        ], 200);

    } catch (\Exception $e) {
        \Log::error('Erreur trackByColisLabel: ' . $e->getMessage());
        
        return response()->json([
            'success' => false,
            'message' => 'Erreur: ' . $e->getMessage()
        ], 500);
    }
}
```

## ✅ Checklist Finale

- [ ] La table `colis` contient des données avec `colis_label`
- [ ] Chaque colis est lié à une `demande_livraison` (directement ou via pivot)
- [ ] Chaque demande a une `livraison` associée
- [ ] Les modèles Eloquent ont les bonnes relations
- [ ] La route `/livraisons/track/{colis_label}` est bien définie
- [ ] Le frontend appelle `GET /api/livraisons/track/CODE` (pas `/livraisons/CODE`)

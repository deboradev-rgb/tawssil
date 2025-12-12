# 🚀 Guide de démarrage rapide

## ⚡ Installation et lancement (5 minutes)

### 1. Configuration de l'API

Ouvrez le fichier `.env` et vérifiez l'URL de votre backend :

```bash
# L'URL doit pointer vers votre API Laravel
VITE_API_BASE_URL=http://localhost:8000/api
```

> 💡 **Note:** Si votre backend Laravel tourne sur un autre port, modifiez cette URL.

### 2. Démarrer l'application

```bash
# Le terminal doit être dans le dossier du projet
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

### 3. Tester le suivi de colis

1. Ouvrez votre navigateur sur `http://localhost:5173`
2. Cliquez sur "Suivre votre colis" sur la page d'accueil
3. Entrez un **ID de livraison** ou un **code PIN** depuis votre base de données
4. Admirez les données en temps réel ! 🎉

## 📝 Exemples de codes à tester

Pour tester rapidement, utilisez un ID de livraison existant dans votre base de données Laravel :

```sql
-- Dans votre base de données, récupérez un ID de livraison
SELECT id, code_pin, status FROM livraisons LIMIT 5;
```

Puis entrez cet ID ou code_pin dans le formulaire de suivi.

## 🔍 Que devriez-vous voir ?

Une fois le code saisi, vous verrez :

- ✅ **Statut actuel** avec couleur dynamique
- ✅ **Barre de progression** (0-100%)
- ✅ **Carte** avec la position (GPS du livreur ou ville par défaut)
- ✅ **Informations du livreur** (si assigné)
- ✅ **Détails du colis** (poids, origine, destination)
- ✅ **Historique** des étapes franchies
- ✅ **Commentaires** s'il y en a

## 🛠️ Vérifications avant de commencer

### Backend Laravel doit être actif

```bash
# Dans le dossier de votre backend Laravel
php artisan serve
```

Vous devriez voir : `Server started on http://localhost:8000`

### Base de données doit avoir des données

Vérifiez que vous avez au moins une livraison :

```sql
SELECT COUNT(*) FROM livraisons;
```

Si vous n'avez pas de données, créez-en via votre application backend ou seeders Laravel.

## 🐛 Problèmes courants

### ❌ Erreur CORS

**Symptôme :** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution :** Dans votre backend Laravel, ajoutez :

```php
// config/cors.php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:5173'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
```

### ❌ 404 Not Found

**Symptôme :** L'API retourne 404

**Solutions possibles :**
1. Vérifiez que l'URL dans `.env` est correcte
2. Vérifiez que le backend Laravel est démarré
3. Testez l'API directement : `http://localhost:8000/api/livraisons`

### ❌ Colis non trouvé

**Symptôme :** Message "Aucune livraison trouvée"

**Solutions :**
1. Vérifiez que l'ID ou code_pin existe dans la base de données
2. Vérifiez dans la console du navigateur (F12) pour voir les erreurs exactes

## 📊 Structure des données attendues

Le backend doit retourner une livraison avec cette structure :

```json
{
  "id": "1",
  "status": "en_transit",
  "client": {
    "nom": "Dupont",
    "prenom": "Jean"
  },
  "livreur_distributeur": {
    "nom": "Mohammed",
    "prenom": "Ali",
    "telephone": "+212 6 12 34 56 78",
    "latitude": 33.5731104,
    "longitude": -7.6207213
  },
  "demande_livraison": {
    "ville_ramassage": "Rabat",
    "ville_livraison": "Casablanca",
    "adresse_ramassage": "12 Rue Example",
    "adresse_livraison": "34 Avenue Test",
    "colis": [{
      "poids": 2.5,
      "type": "Fragile"
    }]
  },
  "date_livraison": "2024-12-06T15:00:00.000000Z",
  "commentaires": []
}
```

## 🎯 Test complet

Pour un test complet de bout en bout :

1. ✅ Backend Laravel démarré
2. ✅ Frontend React démarré (`npm run dev`)
3. ✅ Base de données avec au moins une livraison
4. ✅ CORS configuré
5. ✅ URL de l'API correcte dans `.env`

Entrez un ID valide → Vous devriez voir toutes les informations !

## 📞 Besoin d'aide ?

1. **Console du navigateur (F12)** - Voir les erreurs JavaScript/réseau
2. **Onglet Network (F12)** - Voir les requêtes API et leurs réponses
3. **Logs Laravel** - `storage/logs/laravel.log`

## 🚀 Prêt ?

```bash
npm run dev
```

Bonne découverte ! 🎉

---

Pour plus de détails : `API_INTEGRATION.md` | Pour des exemples : `src/services/trackingService.examples.ts`

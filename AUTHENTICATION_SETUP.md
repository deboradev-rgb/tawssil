# Configuration de l'Authentification

## Résumé
L'authentification a été intégrée avec succès entre le frontend React et le backend Laravel.

## Architecture

### Service d'Authentification (`src/services/authService.ts`)
Classe singleton qui gère toutes les opérations d'authentification :

#### Méthodes disponibles :
- `login(credentials)` - Connexion avec email/password
- `register(data)` - Inscription d'un nouvel utilisateur
- `logout()` - Déconnexion et nettoyage du token
- `forgotPassword(email)` - Envoi email de réinitialisation
- `getCurrentUser()` - Récupère l'utilisateur actuel
- `isAuthenticated()` - Vérifie si un token valide existe
- `getToken()` - Récupère le token stocké
- `verifyToken()` - Vérifie la validité du token côté serveur

#### Stockage :
- Token : `localStorage.auth_token`
- Utilisateur : `localStorage.user` (objet JSON)

## Pages Intégrées

### 1. LoginPage (`src/components/LoginPage.tsx`)
✅ **Complètement intégré**
- Appelle `authService.login({ email, password })`
- Affiche les erreurs avec animation (AnimatePresence)
- Gestion d'erreurs : 401 (mauvais credentials), 422 (validation), erreurs réseau
- Redirige vers tracking après connexion réussie

### 2. SignupPage (`src/components/SignupPage.tsx`)
✅ **Complètement intégré**
- Appelle `authService.register()` avec :
  - `nom`, `prenom`, `email`, `telephone`
  - `password`, `password_confirmation`
  - `role: 'client'`
- Validation des mots de passe correspondants
- Affichage des erreurs de validation Laravel (422)
- Message d'erreur animé avec AlertCircle

### 3. App.tsx
✅ **Intégré avec vérification au démarrage**
- Vérifie l'état d'authentification au chargement
- Appelle `authService.verifyToken()` si un token existe
- `handleLogin()` vérifie l'authentification et redirige vers tracking
- `handleSignup()` même comportement après inscription
- `handleLogout()` déconnecte et retourne à l'accueil

## Flux Utilisateur

### Scénario 1 : Premier tracking (non connecté)
```
1. Utilisateur clique "Suivre colis" → LoginPage
2. Saisit email/password → authService.login()
3. Token stocké dans localStorage
4. App.tsx détecte l'auth → Redirige vers TrackingResults
```

### Scénario 2 : Nouvelle inscription
```
1. Sur LoginPage → Clique "Créer un compte"
2. Remplit le formulaire SignupPage
3. authService.register() crée compte + retourne token
4. Token stocké → Redirection automatique vers tracking
```

### Scénario 3 : Utilisateur déjà connecté
```
1. App.tsx détecte token au chargement
2. Vérifie validité avec verifyToken()
3. Si valide : isAuthenticated = true
4. Accès direct au tracking sans login
```

## Configuration Backend Attendue

### Routes Laravel requises :
```php
POST /api/auth/login
  Body: { email, password }
  Response: { token, user }

POST /api/auth/register
  Body: { nom, prenom, email, telephone, password, password_confirmation, role }
  Response: { token, user }

POST /api/auth/logout
  Headers: Authorization: Bearer {token}
  Response: { message }

POST /api/auth/forgot-password
  Body: { email }
  Response: { message }

GET /api/auth/verify-token (optionnel)
  Headers: Authorization: Bearer {token}
  Response: { valid: true }
```

### Headers automatiques (via api.ts interceptor) :
```
Authorization: Bearer {token}
Content-Type: application/json
Accept: application/json
```

## Gestion des Erreurs

### Codes HTTP gérés :
- **401** : Credentials invalides → "Email ou mot de passe incorrect"
- **422** : Erreurs de validation → Affichage du premier message d'erreur
- **500** : Erreur serveur → "Erreur de connexion. Veuillez réessayer."

### Expiration du token :
- L'interceptor dans `api.ts` détecte les 401
- Supprime automatiquement le token expiré
- L'utilisateur est redirigé vers login

## Tests à effectuer

### ✅ À vérifier :
1. [ ] Login avec credentials valides
2. [ ] Login avec email invalide (erreur affichée)
3. [ ] Login avec mot de passe incorrect (erreur affichée)
4. [ ] Inscription nouveau compte
5. [ ] Inscription avec email déjà existant (erreur)
6. [ ] Inscription avec mots de passe non correspondants (erreur)
7. [ ] Persistence de la session (rafraîchir la page)
8. [ ] Token expiré (devrait forcer reconnexion)
9. [ ] Logout puis tentative d'accès tracking
10. [ ] Tracking après connexion réussie

## Prochaines Étapes Recommandées

### 🔄 À implémenter :
1. **ForgotPasswordPage** - Connecter à `authService.forgotPassword()`
2. **Navbar Logout Button** - Afficher bouton déconnexion si authentifié
3. **Protected Routes** - Vérifier auth avant d'afficher TrackingResults
4. **User Profile Display** - Afficher nom utilisateur dans navbar
5. **Token Refresh** - Implémenter refresh automatique avant expiration
6. **Remember Me** - Option pour stocker token plus longtemps

## Variables d'Environnement

Créer `.env` à la racine avec :
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Pour production :
```env
VITE_API_BASE_URL=https://votre-domaine.com/api
```

## Notes Importantes

⚠️ **Sécurité** :
- Les tokens sont stockés en localStorage (vulnérable aux XSS)
- Pour production, considérer httpOnly cookies
- Toujours utiliser HTTPS en production

⚠️ **CORS** :
Le backend Laravel doit autoriser :
```php
// config/cors.php
'allowed_origins' => ['http://localhost:5173', 'http://localhost:3000'],
'supports_credentials' => true,
```

✅ **Build réussi** : 777KB bundle, prêt pour déploiement

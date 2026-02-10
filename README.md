# Wake Up Call - MVP SaaS B2C

Un SaaS pour aider les utilisateurs à trouver leur voie professionnelle à travers un questionnaire personnalisé et un accompagnement mensuel.

## 🚀 Stack Technique

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Stripe** (abonnement mensuel 25€)

## 📋 Fonctionnalités

- ✅ Landing page attractive
- ✅ Questionnaire flow (5 questions, 1 par écran)
- ✅ Écran de chargement avec animation
- ✅ Écran résultat gratuit
- ✅ Paywall pour l'accès premium
- ✅ Intégration Stripe Checkout
- ✅ Page de succès après paiement

## 🛠️ Installation

1. **Cloner le repository**
   ```bash
   git clone <repo-url>
   cd wake-up-call
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   
   Créer un fichier `.env.local` à la racine du projet :
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

5. **Ouvrir le navigateur**
   
   Accéder à [http://localhost:3000](http://localhost:3000)

## 🔑 Configuration Stripe

### Créer les clés API

1. Créer un compte sur [Stripe](https://stripe.com)
2. Aller dans **Developers > API Keys**
3. Copier la **Publishable key** et la **Secret key**

### Configurer le Webhook (pour la production)

1. Aller dans **Developers > Webhooks**
2. Créer un endpoint : `https://votre-domaine.com/api/webhook`
3. Sélectionner les événements :
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.deleted`
4. Copier le **Signing secret**

### Test en local (avec Stripe CLI)

```bash
# Installer Stripe CLI
brew install stripe/stripe-cli/stripe

# Se connecter
stripe login

# Écouter les webhooks localement
stripe listen --forward-to localhost:3000/api/webhook

# La commande affichera votre webhook secret
```

## 📁 Structure du Projet

```
wake-up-call/
├── app/
│   ├── api/
│   │   ├── checkout/          # API route pour créer une session Stripe
│   │   └── webhook/           # Webhook pour les événements Stripe
│   ├── loading/               # Écran de chargement
│   ├── paywall/               # Écran paywall
│   ├── questionnaire/[id]/    # Flow questionnaire dynamique
│   ├── result/                # Écran résultat (gratuit)
│   ├── success/               # Page de confirmation après paiement
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Landing page
├── components/                # Composants réutilisables
├── lib/
│   ├── questions.ts           # Questions du questionnaire
│   └── stripe.ts              # Configuration Stripe
├── types/
│   └── index.ts               # Types TypeScript
└── public/                    # Assets statiques
```

## 🎯 Parcours Utilisateur

1. **Landing page** (`/`)
   - Présentation du service
   - CTA "Commencer maintenant"

2. **Questionnaire** (`/questionnaire/[1-5]`)
   - 5 questions, 1 par écran
   - Barre de progression
   - Navigation avant/arrière
   - Réponses stockées en localStorage

3. **Chargement** (`/loading`)
   - Animation de 3 secondes
   - Messages de chargement animés

4. **Résultat** (`/result`)
   - Affichage du profil utilisateur
   - Teaser du contenu premium
   - CTA vers le paywall

5. **Paywall** (`/paywall`)
   - Présentation de l'offre (25€/mois)
   - Liste des bénéfices
   - Redirection vers Stripe Checkout

6. **Succès** (`/success`)
   - Confirmation du paiement
   - Instructions pour la suite
   - Email de confirmation

## 🔒 Contraintes V1

- **Pas d'authentification utilisateur** : Accès via email uniquement
- **Paiement obligatoire** : Pour accéder au suivi hebdomadaire
- **Code simple** : Priorité à la lisibilité et la maintenabilité

## 🚢 Déploiement

### Vercel (recommandé)

1. Installer la CLI Vercel
   ```bash
   npm i -g vercel
   ```

2. Déployer
   ```bash
   vercel
   ```

3. Configurer les variables d'environnement dans le dashboard Vercel

### Build de production

```bash
npm run build
npm run start
```

## 📝 Prochaines Étapes (V2)

- [ ] Authentification utilisateur
- [ ] Dashboard personnalisé
- [ ] Système d'emails automatiques
- [ ] Base de données pour stocker les profils
- [ ] Analytics et tracking
- [ ] Programme d'affiliation
- [ ] Version mobile native

## 📄 License

Propriétaire - Tous droits réservés

## 🤝 Support

Pour toute question : contact@wakeup-call.com

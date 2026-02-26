# 🚀 Guide de Démarrage - Projet Task Management

Ce guide vous explique comment lancer le projet complet (API Symfony + Frontend React) avec Docker.

---

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Docker** (https://www.docker.com/products/docker-desktop)
- **Docker Compose** (inclus avec Docker Desktop)
- **Git** (https://git-scm.com)

Pour vérifier que tout est installé :

```bash
docker --version
docker-compose --version
git --version
```

---

## 📥 1. Cloner le projet

```bash
git clone https://github.com/roger959/react--ipssi-tasks.git
cd react--ipssi-tasks
```

---

## 📦 2. Installer les dépendances

### 2.1 Installer les dépendances Backend (API Symfony)

```bash
cd api/api_demo_ipssi
composer install
cd ../..
```

**Explications :**

- `composer install` télécharge tous les packages PHP nécessaires (Symfony, LexikJWT, etc.)
- Ces dépendances sont installées dans le dossier `vendor/`

### 2.2 Installer les dépendances Frontend (React)

```bash
cd react
npm install
cd ..
```

**Explications :**

- `npm install` télécharge tous les packages JavaScript (React, React Router, etc.)
- Ces dépendances sont installées dans le dossier `node_modules/`

---

## ▶️ 3. Lancer le projet

### Option A : Lancer complètement (Recommandé)

```bash
docker-compose up -d
```

Cette commande démarre **automatiquement** :

- ✅ Base de données PostgreSQL (port 5432)
- ✅ API Symfony (http://localhost:80)
- ✅ Frontend React (http://localhost:5173)
- ✅ Nginx (proxy reverse)

### Option B : Lancer avec logs en temps réel

```bash
docker-compose up
```

Appuyez sur `Ctrl+C` pour arrêter.

---

## ✅ 4. Vérifier que tout fonctionne

```bash
docker-compose ps
```

Vous devriez voir **5 conteneurs en état "healthy" ou "running"** :

```
NAME                    STATUS
react--ipssi-tasks-api    running
react--ipssi-tasks-db     healthy
react--ipssi-tasks-nginx  running
react--ipssi-tasks-react  running
```

---

## 🌐 5. Accéder à l'application

### Frontend React

👉 **http://localhost:5173**

### API Symfony (Documentation)

👉 **http://localhost:80**

---

## 👤 6. Se connecter avec les comptes de test

### Administrateur

```
Email : admin@example.com
Mot de passe : admin123
```

### Utilisateur standard

```
Email : user@example.com
Mot de passe : user123
```

### Autre utilisateur

```
Email : marie@example.com
Mot de passe : marie123
```

---

## 📝 7. Fonctionnalités disponibles

### ✨ Authentification

- ✅ Inscription (nouvel utilisateur)
- ✅ Connexion (JWT Token)
- ✅ Déconnexion
- ✅ Protection des pages (AuthGard)

### 📋 Gestion des tâches

- ✅ Voir toutes les tâches
- ✅ Filtrer par statut (En attente, En cours, Complétée)
- ✅ Créer une nouvelle tâche
- ✅ Supprimer une tâche

### 🎨 Design

- ✅ Interface simple et cohérente
- ✅ Responsive design (mobile & desktop)
- ✅ CSS variables pour les couleurs

---

## 🔍 8. Consulter les logs

Pour voir les logs en temps réel :

```bash
# Tous les services
docker-compose logs -f

# Juste l'API
docker-compose logs api -f

# Juste la base de données
docker-compose logs db -f

# Juste React
docker-compose logs react -f
```

---

## 🛑 9. Arrêter le projet

### Arrêter sans supprimer les données

```bash
docker-compose down
```

### Arrêter et supprimer tout (reset complet)

```bash
docker-compose down -v
```

---

## 🔧 10. Commandes utiles

### Reconstruire les images (après modification du code)

```bash
docker-compose build
docker-compose up -d
```

### Redémarrer les services

```bash
docker-compose restart
```

### Voir l'état de tous les services

```bash
docker-compose ps
```

### Exécuter une commande dans un conteneur

```bash
# Exemple : accéder au shell de l'API
docker-compose exec api bash

# Exemple : lister les tâches en base
docker-compose exec db psql -U postgres -d ipssi_db -c "SELECT * FROM task;"
```

---

## 🐛 11. Dépannage

### ❌ Le port 5173 ou 80 est déjà utilisé

```bash
# Vérifier quel processus occupe un port (Windows)
netstat -ano | findstr :5173

# Terminer le processus
taskkill /PID <PID> /F
```

### ❌ Docker n'est pas en train de tourner

```bash
# Relancer Docker Desktop ou le service
docker-compose restart
```

### ❌ La base de données n'est pas accessible

```bash
# Vérifier les logs
docker-compose logs db

# Reconstruire et redémarrer
docker-compose down -v
docker-compose up -d
```

### ❌ Erreur "Permission denied" sur JWT

La base de données s'initialise automatiquement. Les clés JWT sont déjà configurées dans le conteneur.

---

## 📂 12. Structure du projet

```
react--ipssi-tasks/
├── react/                 # Frontend React (Vite)
│   ├── src/
│   │   ├── pages/        # Pages (Login, Register, Tasks)
│   │   ├── components/   # Composants réutilisables
│   │   ├── contexts/     # Contexte JWT
│   │   └── index.css     # Styles globaux
│   └── Dockerfile
│
├── api/                   # Backend Symfony 7.3
│   └── api_demo_ipssi/
│       ├── src/
│       │   ├── Entity/   # Modèles (User, Task)
│       │   ├── Controller/ # Endpoints API
│       │   ├── Repository/
│       │   └── DataFixtures/ # Données de test
│       ├── config/jwt/   # Clés JWT
│       └── Dockerfile
│
├── docker-compose.yml     # Orchestration des services
└── nginx.conf            # Configuration reverse proxy
```

---

## 🚀 13. Exemple complet de démarrage

```bash
# 1. Cloner
git clone https://github.com/roger959/react--ipssi-tasks.git
cd react--ipssi-tasks

# 2. Installer les dépendances Backend
cd api/api_demo_ipssi
composer install
cd ../..

# 3. Installer les dépendances Frontend
cd react
npm install
cd ..

# 4. Lancer les services Docker
docker-compose up -d

# 5. Attendre 10 secondes que les services démarrent
# Vérifier
docker-compose ps

# 6. Ouvrir le navigateur
# Frontend : http://localhost:5173
# API : http://localhost:80

# 7. Se connecter
# Email : admin@example.com
# Mot de passe : admin123

# 8. Profiter ! 🎉
```

---

## 📧 14. Support

Pour toute question ou problème, consultez les logs :

```bash
docker-compose logs -f
```

Ou vérifiez votre configuration locale :

```bash
docker-compose ps
curl http://localhost:80/api/login
```

---

**Bon développement ! 🎉**

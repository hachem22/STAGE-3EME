# FIXTRONIX — Plateforme de Maintenance Industrielle

<p align="center">
  <img src="./frontend/src/assets/logo_transparent.svg" alt="FIXTRONIX Logo" width="320"/>
</p>

<p align="center">
  <strong>Plateforme full-stack de gestion de maintenance, diagnostic et réparation de machines et composants électroniques industriels.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?logo=node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite" />
</p>

---

## 📋 Description du Projet

**FIXTRONIX** est une application web de type GMAO (Gestion de Maintenance Assistée par Ordinateur) développée en **React.js** pour le frontend et **Node.js / Express** pour le backend avec **MongoDB** comme base de données. Elle permet aux entreprises spécialisées dans le diagnostic et la réparation industrielle de gérer leurs techniciens, leurs machines, leurs interventions et leur stock de pièces de rechange dans un seul espace centralisé.

---

## 🏗️ Architecture Technique

```
stage-3eme/
├── backend/              # API REST Node.js / Express
│   ├── models/           # Schémas MongoDB (User, Machine, Intervention, Stock, Order)
│   ├── routes/           # Routes API (auth, machines, interventions, stock, orders)
│   ├── middleware/       # Auth JWT, autorisation par rôle
│   └── server.js         # Point d'entrée backend
│
└── frontend/             # Application React.js (Vite)
    └── src/
        ├── pages/        # LandingPage, Login, DashboardHome, Interventions, Stock, Orders…
        ├── components/   # Sidebar, DashboardLayout, TechnicianTimer
        ├── context/      # AuthContext (JWT)
        └── assets/       # Logo SVG
```

**Stack Technologique :**
| Côté | Technologies |
|------|-------------|
| Frontend | React 18, Vite, React Router v6, Lucide Icons |
| Backend | Node.js, Express.js, JWT, bcryptjs |
| Base de données | MongoDB (Mongoose ODM) |
| Style | CSS custom (Glassmorphism, dark theme, animations) |

---

## 👤 Rôles et Permissions

| Fonctionnalité | Admin | Manager | Technicien |
|----------------|:-----:|:-------:|:----------:|
| Gestion Utilisateurs | ✅ | ❌ | ❌ |
| Gestion Machines | ✅ | ✅ | ❌ |
| Créer une Intervention | ✅ | ✅ | ❌ |
| Voir ses Missions | ✅ | ✅ | ✅ |
| Mettre à jour statut mission | ❌ | ❌ | ✅ |
| Chronomètre Live | ❌ | ❌ | ✅ |
| Gestion Stock | ✅ | ✅ | ❌ |
| Créer Commande de pièces | ❌ | ✅ | ✅ |
| Valider/Rejeter Commande | ❌ | ✅ | ❌ |
| Rapport de Paie | ❌ | ✅ | ❌ |

---

## 🖥️ Interfaces de l'Application

### 1. 🏠 Page d'Accueil (Landing Page)

Présentation publique de FIXTRONIX avec un design industriel premium (dark mode, glassmorphism, badge de statut système, défilement de marques).

![Landing Page](./docs/landing%20page%20.png)

---

### 2. 🔐 Page de Connexion (Login)

Interface d'authentification sécurisée via JWT. Redirection automatique vers le tableau de bord adapté au rôle de l'utilisateur.

![Login](./docs/login.png)

---

### 3. 📊 Tableau de Bord — Administrateur

Vue consolidée de l'activité globale : interventions actives, commandes en attente, niveau du stock. Navigation disponible : Utilisateurs, Machines, Stock.

![Admin Dashboard](./docs/admin%20dhashboard.png)

---

### 4. 👥 Gestion des Utilisateurs (Admin)

Interface de gestion des comptes : liste de tous les utilisateurs avec leur rôle (Admin, Manager, Technicien) et leur statut. Possibilité d'ajouter de nouveaux utilisateurs.

![Admin Users](./docs/admin_usermanager.png)

---

### 5. 📦 Gestion du Stock — Vue Admin

Tableau de suivi quantitatif des pièces de rechange avec indicateurs de statut (**En stock** en vert, **Réapprovisionner** en rouge). Bouton d'ajout d'article réservé aux Admin/Manager.

![Admin Stock](./docs/admin_stockmanager.png)

---

### 6. 📊 Tableau de Bord — Manager

Identique à celui de l'Admin mais avec accès étendu : Machines, Interventions, Stock, Payroll, Commandes. Affiche en temps réel les commandes en attente.

![Manager Dashboard](./docs/manager%20dashboard.png)

---

### 7. 🔧 Interventions & Missions (Manager)

Liste des interventions avec statut visuel coloré (Completed, In Progress, Assigned). Bouton **+ Nouvelle Intervention** ouvre une modal pour assigner une mission à un technicien sur une machine donnée.

![Manager Missions](./docs/manager_mission.png)

---

### 8. 🛒 Commandes de Pièces (Manager)

Tableau de toutes les commandes avec le nom du demandeur, les articles commandés et leur quantité. Les Managers peuvent **Valider** (vert) ou **Rejeter** (rouge) chaque commande en attente.

![Manager Commandes](./docs/manager_comade.png)

---

### 9. 📦 Gestion du Stock — Vue Manager

Même interface que l'Admin. Le Manager peut ajouter des pièces de rechange et surveiller les seuils critiques.

![Manager Stock](./docs/manager_stock.png)

---

### 10. 🛠️ Mes Missions (Technicien)

Vue personnelle du technicien listant toutes ses missions assignées. Chaque mission affiche le type (Diagnostic/Réparation), l'état actuel et la durée. Bouton **Start Mission** pour commencer une intervention.

![Technicien Missions](./docs/technicien_mission.png)

---

### 11. ⏱️ Chronomètre de Mission (Technicien)

Dès qu'une mission est démarrée, un **chronomètre live circulaire** s'affiche avec le temps restant estimé. À la fin, le technicien peut classer la machine comme **Réparable** ou **Non-réparable**. La durée réelle est sauvegardée pour le rapport de paie.

![Technicien Chrono](./docs/technicien_creno.png)

---

## 🚀 Installation et Lancement

### Prérequis
- Node.js v18+
- MongoDB (local ou Atlas)

### 1. Cloner le dépôt
```bash
git clone https://github.com/hachem22/STAGE-3EME.git
cd STAGE-3EME
```

### 2. Backend
```bash
cd backend
npm install
```

Créer un fichier `.env` :
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

```bash
npm start
```

### 3. Frontend
```bash
cd ../frontend
npm install
npm run dev
```

L'application sera disponible sur **http://localhost:5173**

---

## 📁 Modèles de Données

| Entité | Champs clés |
|--------|------------|
| **User** | `name`, `email`, `password (hashed)`, `role` |
| **Machine** | `model`, `serialNumber`, `status`, `lastMaintenance` |
| **Intervention** | `machine`, `technician`, `missionType`, `status`, `repairStatus`, `actualDuration` |
| **Stock** | `itemName`, `quantity`, `minimumThreshold` |
| **Order** | `requestedBy`, `items[{item, quantity}]`, `status` |

---

## 🎨 Design System

| Élément | Valeur |
|---------|--------|
| Couleur principale | Cyan `#00aeef` |
| Fond | Dark `#0a0b0d` |
| Cartes | Glassmorphism `backdrop-filter: blur(12px)` |
| Police | Outfit (Google Fonts) |
| Animations | Float, Marquee, Pulse, Scanline |

---

## 📃 Licence

Projet de stage — **FIXTRONIX Industrial Repair Services** © 2024

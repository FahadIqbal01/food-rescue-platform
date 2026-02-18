# 🍱 Food Rescue Platform

> A comprehensive platform connecting food donors, volunteers, needy individuals, and NGOs to rescue surplus food and fight hunger locally.

---

## 🌟 Mission

Every day, tons of edible food goes to waste while people go hungry. The Food Rescue Platform bridges this gap by connecting:

- 🏪 **Food Donors** - Restaurants, grocery stores, caterers with surplus food
- 🚗 **Volunteers** - Community members who pick up and deliver food
- 🤝 **Recipients** - Individuals and families in need
- 🏢 **NGOs & Food Banks** - Organizations coordinating food distribution

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB v7.0+
- npm v9+

### Installation

1. **Clone the repository**

```bash
   git clone https://github.com/YOUR_USERNAME/food-rescue-platform.git
   cd food-rescue-platform
```

2. **Install dependencies**

```bash
   cd backend
   npm install
```

3. **Set up environment variables**

```bash
   cp .env.example .env.development
   # Edit .env.development with your values
```

4. **Start development server**

```bash
   cd backend
   npm run dev
```

5. **Verify it's running**

```
   GET http://localhost:3000/health
```

---

## 🗂️ Project Structure

```
food-rescue-platform/
   food-rescue-platform/
   ├── backend/         ← Node.js + TypeScript API
   ├── frontend/        ← React web app (coming soon)
   ├── mobile/          ← React Native (Phase 2)
   └── docs/            ← Documentation
```

---

## 🌍 Environments

| Environment | Command           | Database            | Purpose                |
| ----------- | ----------------- | ------------------- | ---------------------- |
| Development | `npm run dev`     | food_rescue_dev     | Local development      |
| Staging     | `npm run staging` | food_rescue_staging | Pre-production testing |
| Production  | `npm start`       | food_rescue_prod    | Live platform          |

---

## 📡 API Overview

Base URL: `http://localhost:3000/api/v1`

| Method | Endpoint         | Description                |
| ------ | ---------------- | -------------------------- |
| GET    | `/health`        | Health check               |
| POST   | `/auth/register` | Register new user          |
| POST   | `/auth/login`    | Login user                 |
| GET    | `/donations`     | Browse available donations |
| POST   | `/donations`     | Create new donation        |
| POST   | `/rescues`       | Claim a rescue             |

> Full API documentation available in `/docs/api/`

---

## 🔐 Environment Variables

See `.env.example` for all required variables.

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:ci
```

---

## 📋 Development Roadmap

- [x] Phase 0: Project setup and architecture
- [ ] Phase 1: MVP - Core food rescue functionality
- [ ] Phase 2: Enhanced features and mobile apps
- [ ] Phase 3: Scale to city-wide coverage
- [ ] Phase 4: Regional expansion

---

## 🤝 Contributing

This project is currently in active development. Contribution guidelines coming soon.

---

## 📄 License

This project is licensed under the MIT License.

---

## 💚 Impact

> _"Saving food, feeding people, building community."_

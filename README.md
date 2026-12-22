# 🌍 RoamAI - AI-Powered Travel Planning Application

**Smart trip planning with real-time weather integration and AI-generated itineraries**

[![GitHub](https://img.shields.io/badge/GitHub-KARTHIKEYAN124%2FRoamAI-blue?style=flat-square&logo=github)](https://github.com/KARTHIKEYAN124/RoamAI)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Vite](https://img.shields.io/badge/Built%20with-Vite-purple?style=flat-square)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)](https://react.dev)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Cities & Attractions](#cities--attractions)
- [API Integration](#api-integration)
- [Contributing](#contributing)
- [Support](#support)

---

## 🎯 Overview

**RoamAI** is a comprehensive travel planning application that helps users discover, explore, and plan perfect trips across 11 global cities. Powered by AI-driven itinerary generation and real-time weather data, RoamAI provides personalized recommendations based on user preferences, budget, and interests.

### Why RoamAI?

✨ **Smart Recommendations** - AI-generated itineraries based on your interests and budget
🌦️ **Weather-Aware** - Real-time weather conditions inform activity recommendations
💰 **Flexible Filtering** - Search by price, category, duration, and rating
🌐 **Global Coverage** - 88+ attractions across 11 major cities worldwide
📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
⚡ **Lightning Fast** - Built with Vite for instant load times
🔄 **Offline Ready** - PWA with service worker support

---

## ✨ Features

### 🔍 Search & Discovery
- **Comprehensive Attraction Database**: 88 attractions across 11 cities
- **Full-Text Search**: Search by name and description
- **Smart Filtering**:
  - 🏷️ **Category Filter**: Landmarks, Museums, Nature, Culture, Food
  - 💰 **Price Range Filter**: Min & Max price sliders (€0 - €100)
  - ⭐ **Sort Options**: By rating, price, or duration
  - 🌟 **Result Counter**: Real-time display of matching attractions

### 🗺️ Destination Management
- **11 Global Cities**:
  - 🇩🇪 Berlin, Germany
  - 🇳🇱 Amsterdam, Netherlands
  - 🇪🇸 Barcelona, Spain
  - 🇫🇷 Paris, France
  - 🇮🇹 Rome, Italy
  - 🇬🇧 London, United Kingdom
  - 🇯🇵 Tokyo, Japan
  - 🇹🇭 Bangkok, Thailand
  - 🇦🇪 Dubai, UAE
  - 🇺🇸 New York, USA
  - 🇦🇺 Sydney, Australia

- **Country/City Selectors**: Dropdown navigation with auto-updates
- **Dynamic Weather Display**: Real-time conditions for selected city

### 🤖 AI-Powered Planning
- **Intelligent Itinerary Generation**: Creates 7-day plans based on:
  - Budget constraints
  - Personal interests (culture, food, nature, landmarks, museums)
  - Activity preferences
  - Optimal routing and timing
- **Cost Estimation**: Automatic budget calculation
- **Activity Duration Planning**: Realistic time allocations
- **Dynamic Recommendations**: Weather-aware suggestions

### 🌦️ Weather Integration
- **Real-Time Data**: Free Open-Meteo API integration
- **Weather Indicators**:
  - 🌡️ Temperature
  - 💨 Wind Speed
  - 💧 Humidity
  - 🌧️ Precipitation
  - ☀️ UV Index
- **5-Minute Auto-Refresh**: Always current weather data
- **Weather-Based Recommendations**: Activity suggestions based on conditions

### 🎨 User Interface
- **Clean, Modern Design**: Intuitive navigation and layout
- **Bold Color Scheme**: 
  - 🔵 Primary Blue (#3b82f6)
  - 🟣 Secondary Purple (#8b5cf6)
  - 🔴 Accent Red (#ef4444)
- **Responsive Grid Layout**: Automatic layout adjustment
- **Card-Based Design**: Easy scanning and comparison
- **Real-Time Filtering**: Instant results as you adjust filters

### 📊 Detailed Attraction Information
Each attraction displays:
- 📍 Name and category
- 💰 Price (€0 - €85)
- ⭐ User rating (4.0 - 4.9)
- ⏱️ Duration (30min - 480min)
- 📝 Description
- 🏷️ Category tag
- ✓ FREE or PAID indicator

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite (lightning-fast dev server)
- **Styling**: Pure CSS with responsive design
- **State Management**: React Hooks (useState, useMemo)

### Backend & Storage
- **Local Database**: Dexie.js (IndexedDB wrapper)
- **API Integration**: Open-Meteo API (weather data)
- **Package Manager**: pnpm (monorepo support)

### Architecture
- **Monorepo**: pnpm workspaces
  - `apps/web` - React frontend
  - `packages/planning-engine` - AI itinerary logic
  - `packages/local-storage` - Dexie database wrapper

### DevOps & Deployment
- **Version Control**: Git
- **Hosting**: Cloudflare Pages (free tier)
- **CI/CD**: GitHub Actions
- **Build**: TypeScript compilation + Vite bundling

---

## 📦 Installation

### Prerequisites
- **Node.js** 16+ (https://nodejs.org/)
- **pnpm** 8+ (`npm install -g pnpm`)
- **Git** (https://git-scm.com/)

### Clone & Setup

```bash
# Clone the repository
git clone https://github.com/KARTHIKEYAN124/RoamAI.git
cd RoamAI

# Install dependencies (all workspaces)
pnpm install

# Start development server
pnpm dev

# Open browser at http://localhost:5173
```

### Build for Production

```bash
# Build all packages
pnpm build

# Output in apps/web/dist
ls apps/web/dist
```

---

## 🚀 Usage

### Starting the App

```bash
cd F:/RoamAI
pnpm dev
```

Then open http://localhost:5173 in your browser.

### Planning a Trip: Step-by-Step

#### 1. **Select Destination**
- Click "PLAN YOUR TRIP" button
- Choose country from dropdown
- City auto-updates based on country
- See all attractions for that city

#### 2. **Browse Attractions**
- See all 8-9 attractions per city
- Each card shows name, price, rating, duration, category

#### 3. **Filter by Price Range**
- Min Price slider: €0 - €100
- Max Price slider: €0 - €100
- Attractions update in real-time
- Examples: €0-€0 (FREE), €0-€30 (Budget), €50-€100 (Premium)

#### 4. **Search & Filter**
- Search by name: "temple", "museum", "bridge"
- Search by description: "historic", "scenic"
- Filter by category: Landmarks, Museums, Nature, Culture, Food
- Sort by: Rating, Price, Duration

#### 5. **Set Trip Parameters**
- Set total budget (€50 - €5000)
- Select interests (optional): Culture, Food, Nature, Landmarks, Museums

#### 6. **Generate AI Itinerary**
- Click "✨ GENERATE ITINERARY" button
- AI creates optimized 7-day plan

#### 7. **View Results**
- See total cost breakdown
- View all selected activities
- Each activity shows rating & duration

#### 8. **Live Journey View**
- Click "👁️ VIEW LIVE JOURNEY" button
- See timeline view of your trip

---

## 📁 Project Structure

```
RoamAI/
├── apps/
│   └── web/                    # React frontend
│       ├── src/
│       │   ├── App.tsx
│       │   ├── App.css
│       │   ├── pages/
│       │   │   ├── LandingPage.tsx
│       │   │   ├── PlannerPage.tsx  (★ Main feature)
│       │   │   ├── LivePage.tsx
│       │   │   └── ExplorePage.tsx
│       │   └── components/
│       │       └── WeatherDisplay.tsx
│       └── package.json
│
├── packages/
│   ├── planning-engine/        # AI itinerary logic
│   │   ├── src/
│   │   │   ├── engine.ts
│   │   │   └── weather.ts
│   │   └── package.json
│   │
│   └── local-storage/          # Dexie database
│       └── package.json
│
├── pnpm-workspace.yaml
├── tsconfig.json
└── README.md
```

---

## 🌍 Cities & Attractions (88 Total)

### By City:
- 🇩🇪 **Berlin** (9): Brandenburg Gate, Pergamon Museum, Berlin Wall, Reichstag, Checkpoint Charlie, German Museum, Museum Island, Tiergarten, Charlottenburg Palace
- 🇳🇱 **Amsterdam** (8): Anne Frank House, Van Gogh Museum, Canal Cruise, Vondelpark, Rijksmuseum, Cheese Museum, Red Light Tour, Bike Tour
- 🇪🇸 **Barcelona** (8): Sagrada Familia, Park Güell, Gothic Quarter, Beach, Casa Batlló, Picasso Museum, Las Ramblas, Cable Car
- 🇫🇷 **Paris** (8): Eiffel Tower, Louvre, Notre-Dame, Champs-Élysées, Versailles, Arc de Triomphe, Seine Cruise, Montmartre
- 🇮🇹 **Rome** (8): Colosseum, Vatican, Roman Forum, Trevi Fountain, Pantheon, Spanish Steps, Sistine Chapel, Borghese Gallery
- 🇬🇧 **London** (8): Big Ben, British Museum, Tower Bridge, Buckingham Palace, Tower of London, Westminster Abbey, London Eye, Piccadilly Circus
- 🇯🇵 **Tokyo** (8): Senso-ji Temple, Meiji Shrine, Tokyo Tower, Shibuya, Tsukiji Market, teamLab Museum, Akihabara, Harajuku
- 🇹🇭 **Bangkok** (8): Grand Palace, Wat Pho, Floating Markets, Street Food, Wat Saket, Damnoen Market, Muay Thai, River Dinner
- 🇦🇪 **Dubai** (8): Burj Khalifa, Dubai Mall, Palm Jumeirah, Desert Safari, Gold Souk, Fountain Show, Ski Dubai, Deira Souk
- 🇺🇸 **New York** (8): Statue of Liberty, Met Museum, Central Park, Times Square, Empire State, Natural History, Brooklyn Bridge, Broadway
- 🇦🇺 **Sydney** (8): Opera House, Bondi Beach, Blue Mountains, Museum, Bridge Climb, Zoo, Manly Walk, Botanic Garden

### Price Distribution:
- 🆓 **FREE**: 20+ attractions
- 💰 **€0-€30**: 40+ attractions
- 💎 **€30-€100**: 20+ attractions

---

## 🌐 API Integration

### Open-Meteo Weather API
Free, no authentication required

```typescript
// Fetches weather data every 5 minutes
const weatherData = await fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,humidity,precipitation,weather_code,uv_index`
);
```

**Weather Display:**
- 🌡️ Temperature
- 💨 Wind speed
- 💧 Humidity
- 🌧️ Precipitation
- ☀️ UV index
- ⛈️ Weather description

---

## 🤝 Contributing

```bash
# Fork & Clone
git clone https://github.com/KARTHIKEYAN124/RoamAI.git
cd RoamAI
pnpm install

# Create Feature Branch
git checkout -b feature/your-feature

# Make Changes
pnpm dev
# ... make your changes ...

# Test
pnpm build

# Commit & Push
git add .
git commit -m "feat: add your feature"
git push origin feature/your-feature

# Create Pull Request on GitHub
```

---

## 📊 Build & Performance

### Build Stats
```
Bundle Size:        282.49 KB
Gzipped:           87.02 KB
Build Time:        ~4.3 seconds
Modules:           47
CSS Size:          9.68 KB (2.49 KB gzipped)
```

### Optimizations
- ⚡ Vite's fast dev server
- 🎯 Automatic code splitting
- 📦 Tree-shaking
- 🔄 Lazy loading
- 💾 Efficient state management

---

## 🔐 Privacy & Security

- ✅ No backend storage - local browser storage only
- ✅ No user tracking
- ✅ No personal data collection
- ✅ Open source & transparent
- ✅ IndexedDB for private storage

---

## 📄 License

MIT License - see LICENSE file for details

---

## 💬 Support

- 🐛 **Report Issues**: https://github.com/KARTHIKEYAN124/RoamAI/issues
- 💡 **Feature Requests**: https://github.com/KARTHIKEYAN124/RoamAI/discussions
- 🐙 **GitHub**: https://github.com/KARTHIKEYAN124/RoamAI

---

## 🎓 Learning Resources

This project demonstrates:
- React 18 & TypeScript
- Monorepo with pnpm
- Vite for fast development
- IndexedDB with Dexie
- RESTful API integration
- Responsive design
- State management with hooks
- Real-time data fetching

---

## 🚀 Quick Start

```bash
# Clone, install, and run in one command
git clone https://github.com/KARTHIKEYAN124/RoamAI.git && cd RoamAI && pnpm install && pnpm dev
```

Then visit: **http://localhost:5173**

---

**Made with ❤️ by [KARTHIKEYAN124](https://github.com/KARTHIKEYAN124)**

**Happy Travel Planning! 🌍✈️**

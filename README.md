# RoamAI Monorepo

RoamAI is a responsive, local-first travel planning interface built with React, TypeScript, Vite, and Tailwind CSS. This is a pnpm workspaces monorepo containing web and mobile applications with shared packages.

## Project Structure

```
roamai-monorepo/
├── apps/
│   ├── web/                 # Web application (Vite + React)
│   └── mobile/              # Mobile application (Expo + React Native)
├── packages/
│   ├── ui/                  # Shared UI components (shadcn/ui)
│   ├── core/                # Core utilities and logic
│   └── api/                 # API client and types
├── package.json             # Root package with workspace config
└── pnpm-workspace.yaml      # pnpm workspace configuration
```

## Prerequisites

- Node.js 20.0.0 or higher
- pnpm 9.0.0 or higher

## Installation

```bash
# Install pnpm if not already installed
npm install -g pnpm

# Install dependencies for all workspaces
pnpm install
```

## Development

### Running the web app

```bash
pnpm --filter @roamai/web dev
```

The development server will start at `http://localhost:5173`.

### Running all apps in parallel

```bash
pnpm dev
```

## Building

### Build all packages and apps

```bash
pnpm build
```

### Build specific workspace

```bash
pnpm --filter @roamai/web build
```

## Available Scripts

### Root level
- `pnpm dev` - Start all development servers in parallel
- `pnpm build` - Build all packages and apps
- `pnpm preview` - Preview production builds
- `pnpm lint` - Run linter across all packages
- `pnpm type-check` - Type check all packages
- `pnpm test` - Run tests across all packages
- `pnpm clean` - Clean all build artifacts and node_modules

### Individual workspace
```bash
pnpm --filter @roamai/web <script>
pnpm --filter @roamai/ui <script>
pnpm --filter @roamai/core <script>
```

## Packages

### @roamai/ui
Shared UI components library built with shadcn/ui, Tailwind CSS, and Radix UI.

**Features:**
- Pre-built shadcn/ui components
- Tailwind CSS styling
- Radix UI primitives
- TypeScript support

### @roamai/core
Core utilities, types, and business logic shared across applications.

**Features:**
- Type definitions
- Utility functions
- Validation with Zod

### @roamai/api
API client and type definitions for backend integration.

**Features:**
- API client with axios
- Type-safe API calls
- Request/response handling

## Apps

### Web App (@roamai/web)
Main travel planning interface optimized for desktop and mobile browsers.

**Tech Stack:**
- React 19
- TypeScript 5
- Vite 5
- Tailwind CSS 3
- shadcn/ui

**Running locally:**
```bash
pnpm --filter @roamai/web dev
```

### Mobile App (@roamai/mobile)
Native mobile application using Expo and React Native.

**Tech Stack:**
- React Native
- Expo
- TypeScript

## Deployment

### Web App to Cloudflare Pages

The web app is configured for deployment to Cloudflare Pages.

**Build Configuration:**
- Build command: `pnpm build`
- Build output: `apps/web/dist`
- Node.js version: LTS

**Manual deployment:**
```bash
pnpm --filter @roamai/web build
# Upload apps/web/dist to Cloudflare Pages
```

## PWA Features

The production web build includes:
- Web manifest for installability
- Offline support via service worker
- Application shell caching

Install from a supported browser after deployment over HTTPS.

## Environment Variables

Create `.env.local` in the root or app directories:

```
VITE_API_URL=http://localhost:3000
```

## Git Workflow

```bash
# Clone the repository
git clone https://github.com/your-org/roamai.git
cd roamai

# Install dependencies
pnpm install

# Create a feature branch
git checkout -b feature/your-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push and create pull request
git push origin feature/your-feature
```

## Contributing

1. Create a feature branch
2. Make changes in the relevant package/app
3. Build and test: `pnpm build && pnpm test`
4. Commit with meaningful messages
5. Create a pull request

## License

MIT

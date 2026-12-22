# Quick Start Guide

Get VoyageAI running in minutes!

## Prerequisites

- **Node.js**: 20.0.0 or higher
- **pnpm**: 9.0.0 or higher

## Installation

### 1. Install pnpm (if not already installed)

```bash
npm install -g pnpm
```

### 2. Install dependencies

From the root directory:

```bash
pnpm install
```

This installs all dependencies for all workspaces (web, mobile, packages).

## Running the Applications

### Web App

Start the development server:

```bash
pnpm --filter @roamai/web dev
```

The app opens automatically at `http://localhost:5173`.

**What you'll see:**
- VoyageAI header
- Welcome message
- Counter demo
- Getting started information

### Mobile App

Start the Expo development server:

```bash
pnpm --filter @roamai/mobile dev
```

Scan the QR code with:
- **iOS**: Camera app or QR scanner
- **Android**: Expo Go app

### Run All Apps

Start all dev servers in parallel:

```bash
pnpm dev
```

## Building for Production

### Web App

```bash
pnpm --filter @roamai/web build
```

Output: `apps/web/dist/`

### All Packages

```bash
pnpm build
```

Builds all packages and apps.

## Project Structure

```
roamai/
├── apps/
│   ├── web/          # React web app with Vite
│   └── mobile/       # React Native app with Expo
├── packages/
│   ├── ui/           # Shared UI components (shadcn/ui)
│   ├── core/         # Shared types and utilities
│   ├── api/          # API client (axios)
│   └── local-storage/ # IndexedDB layer (Dexie.js)
└── [config files]
```

## Available Scripts

### Root Level

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all dev servers |
| `pnpm build` | Build all packages |
| `pnpm preview` | Preview production builds |
| `pnpm lint` | Lint all code |
| `pnpm type-check` | Type check all packages |
| `pnpm test` | Run tests (when configured) |
| `pnpm clean` | Clean all build artifacts |

### Individual Workspace

```bash
pnpm --filter @roamai/web <command>
pnpm --filter @roamai/ui <command>
pnpm --filter @roamai/core <command>
```

## Common Tasks

### Edit the Web App

1. Open `apps/web/src/App.tsx`
2. Make changes
3. Save - the browser auto-refreshes (HMR)

### Add a New Component

1. Create in `packages/ui/src/components/`
2. Export from `packages/ui/src/components/index.ts`
3. Import in your app:
   ```typescript
   import { NewComponent } from '@roamai/ui/components'
   ```

### Add a Shared Type

1. Add to `packages/core/src/types.ts`
2. Import in your app:
   ```typescript
   import { MyType } from '@roamai/core'
   ```

### Add API Integration

1. Use `@roamai/api`:
   ```typescript
   import { createApiClient } from '@roamai/api'
   
   const client = createApiClient({
     baseURL: process.env.VITE_API_URL || 'http://localhost:3000'
   })
   
   const response = await client.get('/trips')
   ```

## Environment Setup

### Web App

Create `apps/web/.env.local`:

```env
VITE_API_URL=http://localhost:3000
```

### Mobile App

Create `apps/mobile/.env.local`:

```env
EXPO_PUBLIC_API_URL=http://localhost:3000
```

## Troubleshooting

### Port Already in Use

**Web app uses 5173:**
```bash
# Vite will use next available port or:
pnpm --filter @roamai/web dev -- --port 5174
```

**Mobile uses 8081:**
```bash
pnpm --filter @roamai/mobile dev -- --port 8082
```

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules
pnpm install
```

### TypeScript Errors

```bash
# Run type checker
pnpm type-check

# Type check specific package
pnpm --filter @roamai/web type-check
```

### Hot Module Replacement (HMR) Not Working

Check firewall settings. Ensure WebSocket connections on port 5173 (web) or 8081 (mobile) are allowed.

## Next Steps

1. **Explore Code**: Check `apps/web/src/App.tsx` to understand the structure
2. **Read Documentation**: Review `README.md` and `ARCHITECTURE.md`
3. **Add Features**: Create components in `packages/ui`
4. **Connect API**: Configure API endpoints in environment variables
5. **Deploy**: Follow `DEPLOYMENT.md` for production deployment

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
# ... edit files ...

# Commit changes
git add .
git commit -m "feat: add my feature"

# Push to your fork
git push origin feature/my-feature

# Create pull request on GitHub
```

See `CONTRIBUTING.md` for detailed contribution guidelines.

## Deployment

### Web App to Cloudflare Pages

1. Push to GitHub
2. Connect repository to Cloudflare Pages
3. Set build command: `pnpm build`
4. Set output: `apps/web/dist`

See `DEPLOYMENT.md` for detailed deployment instructions.

## Documentation

- **README.md** - Project overview
- **ARCHITECTURE.md** - Technical architecture
- **CONTRIBUTING.md** - Contributing guidelines
- **DEPLOYMENT.md** - Deployment guide
- **Package READMEs** - Individual package documentation

## Support

For issues:
1. Check the relevant README or documentation
2. Review GitHub issues
3. Create a new issue with details

## Happy Coding!

VoyageAI is ready for development. Start building! 🚀

# Architecture Overview

VoyageAI is a modern, full-stack travel planning application using a monorepo structure with shared packages.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────┐
│                   End Users                          │
└──────────┬──────────────────────────────┬────────────┘
           │                              │
      ┌────▼─────┐                   ┌────▼─────┐
      │  Web App  │                   │ Mobile   │
      │(Vite+React)                   │  App     │
      │           │                   │(Expo/RN) │
      └────┬──────┘                   └────┬─────┘
           │                              │
           └──────────────┬───────────────┘
                          │
         ┌────────────────▼──────────────┐
         │   Shared Packages             │
         │  - @roamai/ui                │
         │  - @roamai/core              │
         │  - @roamai/api               │
         │  - @roamai/local-storage     │
         └────────────────┬──────────────┘
                          │
        ┌─────────────────┴─────────────────┐
        │                                   │
    ┌───▼────┐                         ┌───▼────┐
    │ Browser│                         │  API   │
    │ APIs   │                         │Backend │
    └────────┘                         └────────┘
```

## Project Structure

### Directory Layout

```
roamai/
├── apps/
│   ├── web/                 # Web application (Vite + React)
│   │   ├── src/
│   │   │   ├── App.tsx
│   │   │   ├── main.tsx
│   │   │   └── index.css
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.ts
│   │   └── tsconfig.json
│   │
│   └── mobile/              # Mobile application (Expo + React Native)
│       ├── src/
│       ├── app.json
│       └── tsconfig.json
│
├── packages/
│   ├── ui/                  # UI Components
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   └── lib/
│   │   ├── tailwind.config.ts
│   │   └── tsconfig.json
│   │
│   ├── core/                # Core Utilities & Types
│   │   ├── src/
│   │   │   ├── types.ts
│   │   │   ├── utils.ts
│   │   │   └── index.ts
│   │   └── tsconfig.json
│   │
│   ├── api/                 # API Client
│   │   ├── src/
│   │   │   ├── client.ts
│   │   │   ├── types.ts
│   │   │   └── index.ts
│   │   └── tsconfig.json
│   │
│   └── local-storage/       # IndexedDB Layer
│       ├── src/
│       │   ├── database.ts
│       │   ├── types.ts
│       │   └── ...
│       └── tsconfig.json
│
├── package.json             # Root workspace config
├── pnpm-workspace.yaml      # pnpm configuration
├── tsconfig.json            # Root TypeScript config
├── .eslintrc.json           # ESLint configuration
├── .prettierrc.json         # Prettier configuration
├── .gitignore
├── README.md
├── CONTRIBUTING.md
├── DEPLOYMENT.md
└── ARCHITECTURE.md
```

## Technology Stack

### Frontend

- **React 19** - UI library
- **TypeScript 5** - Type safety
- **Vite 5** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first styling
- **shadcn/ui** - Component library
- **Radix UI** - Unstyled, accessible components

### Mobile

- **React Native** - Cross-platform mobile
- **Expo** - Managed React Native platform
- **TypeScript** - Type safety

### Shared

- **Zod** - Runtime type validation
- **Axios** - HTTP client
- **Dexie.js** - IndexedDB wrapper
- **Clsx** - Conditional className utility

### Development

- **TypeScript** - Language
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **pnpm** - Package manager with workspaces

### DevOps

- **GitHub Actions** - CI/CD
- **Cloudflare Pages** - Web hosting
- **EAS** - Mobile build service

## Package Relationships

```
@roamai/web
  └── depends on
      ├── @roamai/ui
      ├── @roamai/core
      └── @roamai/api

@roamai/mobile
  └── depends on
      ├── @roamai/ui
      ├── @roamai/core
      └── @roamai/api

@roamai/api
  └── depends on
      └── @roamai/core

@roamai/ui
  └── no internal dependencies

@roamai/core
  └── no internal dependencies

@roamai/local-storage
  └── no internal dependencies
```

## Data Flow

### Web App

```
User Input
    ↓
React Component
    ↓
State Management
    ↓
API Client (@roamai/api)
    ↓
HTTP Request
    ↓
Backend API
    ↓
Response
    ↓
Local Storage Cache (@roamai/local-storage)
    ↓
UI Update
```

### Mobile App

```
User Input
    ↓
React Native Component
    ↓
State Management
    ↓
API Client (@roamai/api)
    ↓
HTTP Request
    ↓
Backend API
    ↓
Response
    ↓
Device Storage (IndexedDB-like)
    ↓
UI Update
```

## Key Design Decisions

### 1. Monorepo Structure (pnpm workspaces)

**Why**: Code sharing, unified tooling, easier refactoring
- Shared types and utilities
- Consistent styling and components
- Single dependency management
- Atomic releases

### 2. Separate UI Package

**Why**: Reusable components across web and mobile
- Decoupled from business logic
- Independent documentation
- Easy component testing
- Clear API surface

### 3. Core Package for Shared Logic

**Why**: DRY principle for domain logic
- Trip management types
- Utility functions
- Business rules
- Validation

### 4. API Package

**Why**: Type-safe API communication
- Centralized HTTP client
- Error handling
- Request/response types
- Easy to mock for testing

### 5. Local Storage Package

**Why**: Offline support and caching
- Client-side data persistence
- Sync capabilities
- IndexedDB management
- Transaction support

## Styling Architecture

### Tailwind CSS

```
packages/ui/tailwind.config.ts (base config)
    ↓
apps/web/tailwind.config.ts (extends base)
    ↓
apps/web/src/index.css (global styles)
    ↓
React Components
```

### CSS Variables

Semantic color system:
- Primary: Main brand color
- Secondary: Secondary actions
- Accent: Highlights
- Destructive: Dangerous actions
- Muted: Subdued elements

## State Management Strategy

### Web App

- React hooks (useState, useContext)
- Optional: Redux, Zustand for complex state
- Local storage for persistence

### Mobile App

- React hooks
- AsyncStorage for persistence
- Context API for app-wide state

## API Integration

### Request Flow

```
Component
  ↓
useQuery/useMutation hook
  ↓
@roamai/api ApiClient
  ↓
Axios interceptors
  ↓
Error handling & caching
  ↓
Backend API
```

### Response Format

```typescript
interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    message: string
    code: string
  }
}
```

## Build Process

### Web App

```
TypeScript (.tsx)
  ↓
Vite transpilation
  ↓
React JSX compilation
  ↓
Tailwind CSS processing
  ↓
Asset optimization
  ↓
Code splitting & minification
  ↓
HTML generation
  ↓
dist/ directory
```

### Mobile App

```
TypeScript (.tsx)
  ↓
Babel transpilation
  ↓
React Native compilation
  ↓
Metro bundler
  ↓
Platform-specific code
  ↓
iOS/Android binaries
```

## Deployment Architecture

### Web App

```
GitHub Repository
  ↓
GitHub Actions CI
  ↓
Type check & lint
  ↓
Build with Vite
  ↓
Upload artifacts
  ↓
Deploy to Cloudflare Pages
  ↓
Global CDN distribution
  ↓
Users
```

### Mobile App

```
GitHub Repository
  ↓
GitHub Actions
  ↓
EAS Build service
  ↓
Platform-specific builds (iOS/Android)
  ↓
App Store Connect / Google Play Console
  ↓
App stores
  ↓
Users
```

## Performance Considerations

### Web App

- Code splitting by route
- Lazy loading components
- Image optimization
- CSS purging with Tailwind
- Caching strategies
- Service worker for offline

### Mobile App

- Dynamic delivery for app size
- Asset compression
- Code splitting
- Lazy component loading
- Memory management

## Security Architecture

### Authentication

- JWT tokens (assumed in backend)
- Secure token storage
- Auto-logout on expiration
- HTTPS enforcement

### Data Protection

- End-to-end encryption (optional)
- Secure local storage
- CORS configuration
- API rate limiting (backend)

### Dependencies

- Regular updates
- Security audit tools
- Dependency scanning in CI
- Minimal external dependencies

## Scaling Considerations

### Horizontal Scaling

- Cloudflare handles web traffic
- API backend can scale independently
- Database replication
- Cache layer (Redis)

### Vertical Scaling

- Code splitting for smaller bundles
- Lazy loading strategies
- Efficient state management
- Asset optimization

## Monitoring & Observability

### Metrics

- Web analytics (Cloudflare)
- Error tracking (Sentry)
- Performance monitoring
- API response times

### Logging

- Backend API logs
- Client-side error reporting
- User behavior tracking
- Performance metrics

## Future Enhancements

1. **State Management**: Consider Redux/Zustand for complex state
2. **Testing**: Add unit and E2E tests
3. **PWA**: Enhanced offline support
4. **Backend**: Deploy backend service
5. **Analytics**: User behavior tracking
6. **Internationalization**: Multi-language support
7. **Accessibility**: Enhanced a11y features
8. **Performance**: Web Workers for heavy computation

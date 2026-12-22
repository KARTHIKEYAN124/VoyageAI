# @roamai/web

VoyageAI web application - A responsive, local-first travel planning interface built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Modern React 19 with TypeScript
- Vite for fast development and optimized builds
- Tailwind CSS for responsive styling
- shadcn/ui components
- Hot Module Replacement (HMR)
- Production-ready build optimization
- PWA support for offline access

## Quick Start

Install dependencies (from monorepo root):

```bash
pnpm install
```

Start development server:

```bash
pnpm --filter @roamai/web dev
```

The app will open automatically at `http://localhost:5173`.

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm type-check` - Check TypeScript types
- `pnpm lint` - Run ESLint
- `pnpm clean` - Clean build artifacts

## Project Structure

```
src/
├── App.tsx          # Main application component
├── App.css          # App styles
├── main.tsx         # Entry point
└── index.css        # Global styles with Tailwind
```

## Dependencies

### Runtime
- `react` - UI library
- `react-dom` - React DOM rendering
- `@roamai/ui` - Shared component library
- `@roamai/core` - Core utilities
- `@roamai/api` - API client

### Development
- `typescript` - Type safety
- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - React plugin for Vite
- `tailwindcss` - Utility-first CSS
- `postcss` - CSS processing
- `autoprefixer` - Vendor prefixes

## Configuration

### TypeScript

The app uses TypeScript with strict type checking. Configuration is in `tsconfig.json` with path aliases for imports:

```typescript
import { Button } from '@roamai/ui/components'
import { Trip } from '@roamai/core'
```

### Tailwind CSS

Configured in `tailwind.config.ts` with theme variables and utility extensions.

### Vite

Configured in `vite.config.ts` with:
- React plugin for JSX
- Path aliases
- Development server settings
- Build optimizations

## Building for Production

```bash
pnpm --filter @roamai/web build
```

Output: `dist/`

The build includes:
- Minified and optimized JavaScript
- CSS processing and minification
- Asset optimization
- Source maps (can be disabled in config)

## Deployment

### Cloudflare Pages

The app is configured for deployment to Cloudflare Pages:

1. Connect your git repository to Cloudflare Pages
2. Set build command: `pnpm build`
3. Set build output: `dist`
4. Use Node.js LTS

### Other Platforms

The `dist/` directory is static and can be deployed to any static hosting:
- Vercel
- Netlify
- AWS S3
- GitHub Pages
- Any CDN

## PWA Features

The production build includes service worker support for:
- Offline access
- Background sync
- Installation as app
- Push notifications (framework ready)

## Environment Variables

Create `.env.local`:

```
VITE_API_URL=http://localhost:3000
VITE_ENV=development
```

Access in code:

```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## Performance Tips

1. Code splitting with React.lazy()
2. Image optimization with webp
3. CSS modules for style scoping
4. Bundle analysis with `vite-bundle-visualizer`

## Troubleshooting

### Port already in use
The dev server uses port 5173. If it's taken, Vite will use the next available port.

### HMR not working
Check firewall settings and ensure WebSocket connections are allowed.

### Type errors
Run `pnpm type-check` to get detailed TypeScript diagnostics.

## License

MIT

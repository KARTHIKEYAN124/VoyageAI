# @roamai/mobile

VoyageAI mobile application - A cross-platform travel planning interface built with React Native and Expo.

## Features

- Cross-platform development (iOS and Android)
- Shared UI components from @roamai/ui
- TypeScript support
- Fast refresh for rapid development
- EAS Build for cloud builds
- EAS Submit for app store distribution

## Prerequisites

- Node.js 20.0.0 or higher
- pnpm 9.0.0 or higher
- Expo CLI (optional): `npm install -g expo-cli`

## Quick Start

Install dependencies (from monorepo root):

```bash
pnpm install
```

Start the development server:

```bash
pnpm --filter @roamai/mobile dev
```

### Running on devices

#### iOS Simulator
```bash
pnpm --filter @roamai/mobile dev -- -i
```

#### Android Emulator
```bash
pnpm --filter @roamai/mobile dev -- -a
```

#### Physical Device
Scan the QR code with:
- **iOS**: Camera app or QR code reader, tap notification
- **Android**: Expo Go app

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for distribution
- `pnpm type-check` - Check TypeScript types
- `pnpm lint` - Run ESLint
- `pnpm clean` - Clean build artifacts

## Project Structure

```
src/
├── App.tsx          # Main application component
├── screens/         # Screen components
├── components/      # UI components
└── navigation/      # Navigation setup
```

## Dependencies

### Runtime
- `react` - UI library
- `react-native` - Mobile framework
- `expo` - Managed framework
- `expo-router` - Navigation
- `@roamai/ui` - Shared components
- `@roamai/core` - Core utilities
- `@roamai/api` - API client

### Development
- `typescript` - Type safety
- `@types/react-native` - React Native types

## Configuration

### app.json

Main configuration file for Expo:

```json
{
  "expo": {
    "name": "VoyageAI",
    "slug": "roamai",
    "version": "0.1.0",
    "platforms": ["ios", "android"],
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/icon.png"
      }
    }
  }
}
```

## Sharing Code with Web

Both apps import from shared packages:

```typescript
// Shared UI
import { Button } from '@roamai/ui/components'

// Shared types and utilities
import { Trip, formatDate } from '@roamai/core'

// API client
import { createApiClient } from '@roamai/api'
```

## Building for Production

### Development Build
```bash
pnpm --filter @roamai/mobile dev
```

### Preview Build
```bash
eas build --platform=ios --build-type=preview
eas build --platform=android --build-type=preview
```

### Production Build
```bash
eas build --platform=ios
eas build --platform=android
```

## Deployment

### EAS Submit (Recommended)

Automatically submit to App Store and Play Store:

```bash
eas submit --platform=ios
eas submit --platform=android
```

### Manual Submission

1. iOS: Use Xcode and App Store Connect
2. Android: Use Google Play Console

## Environment Variables

Create `.env.local`:

```
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_ENV=production
```

Access in code:

```typescript
const apiUrl = process.env.EXPO_PUBLIC_API_URL
```

## Debugging

### Logs
```bash
pnpm --filter @roamai/mobile dev
# Press 'j' to open debugger
```

### Network
Use Expo DevTools to inspect network requests:
1. Open Expo DevTools (press 'D' in terminal)
2. Select "Network"

## Performance Optimization

1. Use `React.memo()` for expensive components
2. Lazy load screens with `React.lazy()`
3. Optimize images with `Image.resolveAssetSource()`
4. Profile with Expo DevTools

## Troubleshooting

### Port already in use
The default port is 8081. Change it:
```bash
pnpm dev -- --port 8082
```

### Module not found errors
Clear cache and reinstall:
```bash
rm -rf node_modules
pnpm install
```

### TypeScript errors
Run type check:
```bash
pnpm type-check
```

## Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Native Documentation](https://reactnative.dev)
- [EAS Documentation](https://docs.expo.dev/eas)

## License

MIT

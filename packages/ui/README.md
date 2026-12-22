# @roamai/ui

A shared UI component library for VoyageAI travel app built with React, TypeScript, Tailwind CSS, and shadcn/ui patterns.

## Features

- Modern, accessible React components
- Tailwind CSS for styling with light/dark theme support
- Travel app-inspired color palette
- Built with Radix UI primitives for robust behavior
- TypeScript support with full type safety
- Responsive design utilities

## Components

### Core Components

- **Button** - Versatile button with multiple variants (default, destructive, outline, secondary, ghost, link)
- **Card** - Container component with header, footer, title, description, and content sections
- **Input** - Text input field with built-in focus states
- **Badge** - Labels and status indicators with multiple variants
- **Progress** - Progress bar for showing completion status

### Composite Components

- **Tabs** - Tabbed interface with list, trigger, and content
- **Select** - Dropdown select component with keyboard navigation
- **Dialog** - Modal dialog with overlay, header, footer, and close button
- **Drawer** - Side drawer/sidebar panel with multiple side options
- **Sheet** - Alternative sheet component with slide animations

## Color Palette

### Primary (Blue)
- Travel-inspired primary color suitable for action buttons and links

### Secondary (Orange/Amber)
- Accent color for highlights and important elements

### Accent (Teal/Green)
- Status and success indicators

### Semantic Colors
- Danger/Red for destructive actions
- Warning/Yellow for warnings
- Success/Green for successful operations

## Hooks

- **useMediaQuery** - Responsive design hook for media queries
- **useIsMobile** - Detect mobile viewport
- **useIsTablet** - Detect tablet viewport
- **useIsDesktop** - Detect desktop viewport

## Utilities

- **cn()** - Merge Tailwind CSS classes with conflict resolution
- **getVariantClass()** - Helper for managing component variants

## Theme

Automatic light/dark theme support using CSS custom properties. Add the `dark` class to any parent element to enable dark mode.

## Usage

```typescript
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from "@roamai/ui";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Travel Search</CardTitle>
        <CardDescription>Find your next adventure</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input placeholder="Destination..." />
        <Button>Search</Button>
      </CardContent>
    </Card>
  );
}
```

## Development

```bash
# Build components
npm run build

# Watch for changes
npm run dev

# Type checking
npm run type-check
```

## License

MIT

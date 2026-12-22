# @roamai/core

Core utilities, types, and business logic for VoyageAI applications.

## Features

- Type-safe type definitions
- Utility functions for common operations
- Validation helpers
- Travel planning domain models

## Types

- `Trip` - Trip entity with dates and destination
- `Location` - Location with coordinates and metadata
- `Itinerary` - Day-by-day itinerary management
- `Activity` - Individual activities in an itinerary
- `User` - User entity with roles
- `UserRole` - User role enumeration

## Utilities

- `formatDate()` - Format dates for display
- `calculateTripDuration()` - Calculate trip duration in days
- `generateId()` - Generate unique IDs
- `groupBy()` - Group array items by a key

## Usage

```typescript
import { Trip, formatDate, calculateTripDuration } from '@roamai/core'

const trip: Trip = {
  id: '1',
  name: 'Europe Adventure',
  destination: 'Paris',
  startDate: new Date('2024-06-01'),
  endDate: new Date('2024-06-15'),
}

console.log(formatDate(trip.startDate))
console.log(calculateTripDuration(trip.startDate, trip.endDate))
```

## Building

```bash
pnpm --filter @roamai/core build
```

## Development

Watch mode:

```bash
pnpm --filter @roamai/core dev
```

Type checking:

```bash
pnpm --filter @roamai/core type-check
```

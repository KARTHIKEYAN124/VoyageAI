# @roamai/local-storage

Local storage layer for VoyageAI using Dexie.js database schema.

## Overview

This package provides a complete local-first data layer with Dexie.js, supporting eight main entities:

- **UserPreferences** - User settings and preferences
- **SavedTrips** - Trip information and metadata
- **TravelHistory** - Historical travel records
- **FavouriteDestinations** - Favorite travel destinations
- **ItineraryRevisions** - Trip itinerary versions and revisions
- **OfflineRoutes** - Cached offline route data
- **AIDecisionLogs** - AI-generated decisions and feedback
- **ResearchScenarios** - Travel research and analysis scenarios

## Installation

```bash
pnpm add @roamai/local-storage
```

## Quick Start

### Initialize Database

```typescript
import { db } from '@roamai/local-storage';

// Database is automatically initialized on import
```

### CRUD Operations

Each entity has a dedicated CRUD module:

```typescript
import { savedTripsCRUD } from '@roamai/local-storage';

// Create
const tripId = await savedTripsCRUD.create({
  name: 'Europe Trip',
  destination: 'Paris',
  startDate: new Date('2024-06-01'),
  endDate: new Date('2024-06-15'),
  budget: 5000,
  currency: 'USD',
  tags: ['summer', 'europe'],
});

// Read
const trip = await savedTripsCRUD.read(tripId);
const allTrips = await savedTripsCRUD.readAll();
const parisTrips = await savedTripsCRUD.readByDestination('Paris');

// Update
await savedTripsCRUD.update(tripId, {
  budget: 5500,
});

// Delete
await savedTripsCRUD.delete(tripId);
```

### Available CRUD Modules

- `userPreferencesCRUD` - User preferences management
- `savedTripsCRUD` - Saved trips management
- `travelHistoryCRUD` - Travel history records
- `favouriteDestinationsCRUD` - Favorite destinations
- `itineraryRevisionsCRUD` - Itinerary revisions
- `offlineRoutesCRUD` - Offline routes
- `aiDecisionLogsCRUD` - AI decision logs
- `researchScenariosCRUD` - Research scenarios

### Migrations and Data Management

```typescript
import { migrations } from '@roamai/local-storage';

// Export all data
const allData = await migrations.exportAll();

// Import data
const result = await migrations.importData(allData);

// Get database statistics
const stats = await migrations.getStatistics();
console.log(`Total records: ${stats.totalRecords}`);

// Clean up old records (older than 90 days)
const cleanupResult = await migrations.cleanupOldRecords(90);

// Validate database integrity
const validation = await migrations.validateIntegrity();

// Clear all data
await migrations.clearAll();
```

## Entity Types

### UserPreference

```typescript
interface UserPreference {
  id?: number;
  key: string;
  value: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### SavedTrip

```typescript
interface SavedTrip {
  id?: number;
  name: string;
  description?: string;
  destination: string;
  startDate: Date;
  endDate: Date;
  budget?: number;
  currency?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

### TravelHistory

```typescript
interface TravelHistory {
  id?: number;
  tripId?: number;
  destination: string;
  visitDate: Date;
  duration: number;
  notes?: string;
  rating?: number;
  photos?: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

### FavouriteDestination

```typescript
interface FavouriteDestination {
  id?: number;
  name: string;
  country: string;
  region?: string;
  description?: string;
  lastVisited?: Date;
  visitCount: number;
  rating: number;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

### ItineraryRevision

```typescript
interface ItineraryRevision {
  id?: number;
  tripId: number;
  revisionNumber: number;
  title: string;
  description?: string;
  days: ItineraryDay[];
  status: 'draft' | 'approved' | 'archived';
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### OfflineRoute

```typescript
interface OfflineRoute {
  id?: number;
  name: string;
  startLocation: string;
  endLocation: string;
  distance: number;
  duration: number;
  waypoints: Waypoint[];
  transportMode: 'car' | 'public_transit' | 'bicycle' | 'walking';
  mapData: string;
  savedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### AIDecisionLog

```typescript
interface AIDecisionLog {
  id?: number;
  timestamp: Date;
  userId?: string;
  inputData: Record<string, unknown>;
  decision: string;
  reasoning: string;
  confidence: number;
  outcome?: Record<string, unknown>;
  feedback?: 'helpful' | 'not_helpful' | 'neutral';
  createdAt: Date;
  updatedAt: Date;
}
```

### ResearchScenario

```typescript
interface ResearchScenario {
  id?: number;
  name: string;
  description: string;
  type: 'travel_planning' | 'budget_analysis' | 'itinerary_optimization' | 'destination_research';
  parameters: Record<string, unknown>;
  results: Record<string, unknown>;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## Database Schema

Dexie.js tables are configured with optimized indexes:

```
userPreferences: ++id, key
savedTrips: ++id, destination, [startDate+endDate]
travelHistory: ++id, destination, visitDate
favouriteDestinations: ++id, name, country
itineraryRevisions: ++id, tripId, revisionNumber, status
offlineRoutes: ++id, startLocation, endLocation, transportMode
aiDecisionLogs: ++id, timestamp, userId
researchScenarios: ++id, type, status, name
```

## Key Features

- **Full TypeScript Support** - Complete type definitions for all entities
- **CRUD Operations** - Create, Read, Update, Delete for all entities
- **Advanced Queries** - Filter by multiple fields, date ranges, and relationships
- **Data Import/Export** - Easy data migration and backup
- **Data Cleanup** - Automatic cleanup of old records
- **Database Validation** - Integrity checks and statistics
- **Offline Support** - Full offline capability with Dexie.js
- **Transaction Support** - Atomic operations across multiple tables

## Performance Considerations

- Indexes are created on frequently queried fields
- Compound indexes for common query patterns ([startDate+endDate])
- Lazy loading of related data to minimize memory footprint
- Efficient pagination and filtering support

## Contributing

See the main VoyageAI repository for contribution guidelines.

## License

MIT

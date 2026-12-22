import Dexie, { Table } from 'dexie';

export interface UserPreferences {
  id?: number;
  theme: 'light' | 'dark';
  language: string;
  defaultBudget: number;
  defaultDuration: number;
  interests: string[];
  accessibility: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SavedTrip {
  id?: number;
  name: string;
  destination: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  itinerary: Activity[];
  status: 'planning' | 'active' | 'completed' | 'archived';
  groupMembers?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Activity {
  id: string;
  name: string;
  coordinates: [number, number];
  category: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  estimatedCost: number;
  rating: number;
  description: string;
  imageUrl?: string;
  accessibility?: string[];
  openingHours?: { [key: string]: string };
}

export interface TravelHistory {
  id?: number;
  tripId: number;
  date: Date;
  destinationReached: string;
  timeSpent: number;
  costSpent: number;
  notes?: string;
}

export interface FavouriteDestination {
  id?: number;
  name: string;
  coordinates: [number, number];
  category: string;
  rating: number;
  visits: number;
  lastVisited?: Date;
  notes?: string;
}

export interface ItineraryRevision {
  id?: number;
  tripId: number;
  revisionNumber: number;
  reason: string;
  previousItinerary: Activity[];
  newItinerary: Activity[];
  timestamp: Date;
  accepted: boolean;
}

export interface OfflineRoute {
  id?: number;
  from: string;
  to: string;
  distance: number;
  duration: number;
  geometry: string;
  transportMode: 'walking' | 'transit' | 'car';
  cached: Date;
}

export interface AIDecisionLog {
  id?: number;
  tripId: number;
  decision: string;
  reasoning: string;
  alternatives: string[];
  selected: string;
  timestamp: Date;
}

export interface ResearchScenario {
  id?: number;
  name: string;
  description: string;
  baseItinerary: Activity[];
  disruption: string;
  results: {
    localRepair?: Activity[];
    partialReplan?: Activity[];
    fullReplan?: Activity[];
  };
  timestamp: Date;
}

export class VoyageAIDB extends Dexie {
  userPreferences!: Table<UserPreferences>;
  savedTrips!: Table<SavedTrip>;
  travelHistory!: Table<TravelHistory>;
  favouriteDestinations!: Table<FavouriteDestination>;
  itineraryRevisions!: Table<ItineraryRevision>;
  offlineRoutes!: Table<OfflineRoute>;
  aiDecisionLogs!: Table<AIDecisionLog>;
  researchScenarios!: Table<ResearchScenario>;

  constructor() {
    super('roamai');
    this.version(1).stores({
      userPreferences: 'id',
      savedTrips: 'id, status, startDate',
      travelHistory: 'id, tripId, date',
      favouriteDestinations: 'id, name, category',
      itineraryRevisions: 'id, tripId, timestamp',
      offlineRoutes: 'id, [from+to]',
      aiDecisionLogs: 'id, tripId, timestamp',
      researchScenarios: 'id, timestamp'
    });
  }
}

export const db = new VoyageAIDB();

export async function initializeDatabase() {
  try {
    const prefs = await db.userPreferences.toArray();
    if (prefs.length === 0) {
      await db.userPreferences.add({
        theme: 'light',
        language: 'en',
        defaultBudget: 100,
        defaultDuration: 8,
        interests: ['culture', 'food'],
        accessibility: [],
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    return true;
  } catch (error) {
    console.error('Database initialization error:', error);
    return false;
  }
}

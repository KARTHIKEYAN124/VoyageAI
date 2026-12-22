export interface UserPreference {
  id?: number;
  key: string;
  value: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavedTrip {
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

export interface TravelHistory {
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

export interface FavouriteDestination {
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

export interface ItineraryRevision {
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

export interface ItineraryDay {
  dayNumber: number;
  date: Date;
  activities: Activity[];
  meals?: Meal[];
  accommodation?: string;
  notes?: string;
}

export interface Activity {
  id: string;
  time: string;
  title: string;
  description?: string;
  location?: string;
  duration: number;
  category: string;
  estimatedCost?: number;
}

export interface Meal {
  id: string;
  time: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  restaurant?: string;
  estimatedCost?: number;
  notes?: string;
}

export interface OfflineRoute {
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

export interface Waypoint {
  id: string;
  latitude: number;
  longitude: number;
  name?: string;
  order: number;
}

export interface AIDecisionLog {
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

export interface ResearchScenario {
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

export type DatabaseEntity =
  | UserPreference
  | SavedTrip
  | TravelHistory
  | FavouriteDestination
  | ItineraryRevision
  | OfflineRoute
  | AIDecisionLog
  | ResearchScenario;

import { db } from './database';
import type {
  UserPreference,
  SavedTrip,
  TravelHistory,
  FavouriteDestination,
  ItineraryRevision,
  OfflineRoute,
  AIDecisionLog,
  ResearchScenario,
} from './types';

// ==================== UserPreferences CRUD ====================

export const userPreferencesCRUD = {
  async create(preference: Omit<UserPreference, 'id'>): Promise<number> {
    return db.userPreferences.add({
      ...preference,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },

  async read(id: number): Promise<UserPreference | undefined> {
    return db.userPreferences.get(id);
  },

  async readByKey(key: string): Promise<UserPreference | undefined> {
    return db.userPreferences.where('key').equals(key).first();
  },

  async readAll(): Promise<UserPreference[]> {
    return db.userPreferences.toArray();
  },

  async update(id: number, updates: Partial<UserPreference>): Promise<boolean> {
    return db.userPreferences
      .update(id, {
        ...updates,
        updatedAt: new Date(),
      })
      .then((count) => count > 0);
  },

  async delete(id: number): Promise<boolean> {
    return db.userPreferences.delete(id).then((count) => count > 0);
  },

  async deleteByKey(key: string): Promise<boolean> {
    return db.userPreferences.where('key').equals(key).delete().then((count) => count > 0);
  },
};

// ==================== SavedTrips CRUD ====================

export const savedTripsCRUD = {
  async create(trip: Omit<SavedTrip, 'id'>): Promise<number> {
    return db.savedTrips.add({
      ...trip,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },

  async read(id: number): Promise<SavedTrip | undefined> {
    return db.savedTrips.get(id);
  },

  async readAll(): Promise<SavedTrip[]> {
    return db.savedTrips.toArray();
  },

  async readByDestination(destination: string): Promise<SavedTrip[]> {
    return db.savedTrips.where('destination').equals(destination).toArray();
  },

  async readByDateRange(startDate: Date, endDate: Date): Promise<SavedTrip[]> {
    return db.savedTrips.where('[startDate+endDate]').between([startDate, new Date(0)], [endDate, new Date()]).toArray();
  },

  async update(id: number, updates: Partial<SavedTrip>): Promise<boolean> {
    return db.savedTrips
      .update(id, {
        ...updates,
        updatedAt: new Date(),
      })
      .then((count) => count > 0);
  },

  async delete(id: number): Promise<boolean> {
    return db.savedTrips.delete(id).then((count) => count > 0);
  },

  async deleteAll(): Promise<number> {
    return db.savedTrips.clear();
  },
};

// ==================== TravelHistory CRUD ====================

export const travelHistoryCRUD = {
  async create(history: Omit<TravelHistory, 'id'>): Promise<number> {
    return db.travelHistory.add({
      ...history,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },

  async read(id: number): Promise<TravelHistory | undefined> {
    return db.travelHistory.get(id);
  },

  async readAll(): Promise<TravelHistory[]> {
    return db.travelHistory.toArray();
  },

  async readByDestination(destination: string): Promise<TravelHistory[]> {
    return db.travelHistory.where('destination').equals(destination).toArray();
  },

  async readByDateRange(startDate: Date, endDate: Date): Promise<TravelHistory[]> {
    return db.travelHistory
      .where('visitDate')
      .between(startDate, endDate)
      .toArray();
  },

  async update(id: number, updates: Partial<TravelHistory>): Promise<boolean> {
    return db.travelHistory
      .update(id, {
        ...updates,
        updatedAt: new Date(),
      })
      .then((count) => count > 0);
  },

  async delete(id: number): Promise<boolean> {
    return db.travelHistory.delete(id).then((count) => count > 0);
  },
};

// ==================== FavouriteDestinations CRUD ====================

export const favouriteDestinationsCRUD = {
  async create(destination: Omit<FavouriteDestination, 'id'>): Promise<number> {
    return db.favouriteDestinations.add({
      ...destination,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },

  async read(id: number): Promise<FavouriteDestination | undefined> {
    return db.favouriteDestinations.get(id);
  },

  async readAll(): Promise<FavouriteDestination[]> {
    return db.favouriteDestinations.toArray();
  },

  async readByCountry(country: string): Promise<FavouriteDestination[]> {
    return db.favouriteDestinations.where('country').equals(country).toArray();
  },

  async readByName(name: string): Promise<FavouriteDestination | undefined> {
    return db.favouriteDestinations.where('name').equals(name).first();
  },

  async readTopRated(limit: number = 10): Promise<FavouriteDestination[]> {
    return db.favouriteDestinations.orderBy('rating').reverse().limit(limit).toArray();
  },

  async update(id: number, updates: Partial<FavouriteDestination>): Promise<boolean> {
    return db.favouriteDestinations
      .update(id, {
        ...updates,
        updatedAt: new Date(),
      })
      .then((count) => count > 0);
  },

  async delete(id: number): Promise<boolean> {
    return db.favouriteDestinations.delete(id).then((count) => count > 0);
  },
};

// ==================== ItineraryRevisions CRUD ====================

export const itineraryRevisionsCRUD = {
  async create(revision: Omit<ItineraryRevision, 'id'>): Promise<number> {
    return db.itineraryRevisions.add({
      ...revision,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },

  async read(id: number): Promise<ItineraryRevision | undefined> {
    return db.itineraryRevisions.get(id);
  },

  async readAll(): Promise<ItineraryRevision[]> {
    return db.itineraryRevisions.toArray();
  },

  async readByTripId(tripId: number): Promise<ItineraryRevision[]> {
    return db.itineraryRevisions.where('tripId').equals(tripId).toArray();
  },

  async readLatestByTripId(tripId: number): Promise<ItineraryRevision | undefined> {
    return db.itineraryRevisions
      .where('tripId')
      .equals(tripId)
      .orderBy('revisionNumber')
      .reverse()
      .first();
  },

  async readByStatus(status: 'draft' | 'approved' | 'archived'): Promise<ItineraryRevision[]> {
    return db.itineraryRevisions.where('status').equals(status).toArray();
  },

  async update(id: number, updates: Partial<ItineraryRevision>): Promise<boolean> {
    return db.itineraryRevisions
      .update(id, {
        ...updates,
        updatedAt: new Date(),
      })
      .then((count) => count > 0);
  },

  async delete(id: number): Promise<boolean> {
    return db.itineraryRevisions.delete(id).then((count) => count > 0);
  },

  async deleteByTripId(tripId: number): Promise<number> {
    return db.itineraryRevisions.where('tripId').equals(tripId).delete();
  },
};

// ==================== OfflineRoutes CRUD ====================

export const offlineRoutesCRUD = {
  async create(route: Omit<OfflineRoute, 'id'>): Promise<number> {
    return db.offlineRoutes.add({
      ...route,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },

  async read(id: number): Promise<OfflineRoute | undefined> {
    return db.offlineRoutes.get(id);
  },

  async readAll(): Promise<OfflineRoute[]> {
    return db.offlineRoutes.toArray();
  },

  async readByRoute(startLocation: string, endLocation: string): Promise<OfflineRoute[]> {
    return db.offlineRoutes.where('startLocation').equals(startLocation).filter((route) => route.endLocation === endLocation).toArray();
  },

  async readByTransportMode(transportMode: string): Promise<OfflineRoute[]> {
    return db.offlineRoutes.where('transportMode').equals(transportMode).toArray();
  },

  async update(id: number, updates: Partial<OfflineRoute>): Promise<boolean> {
    return db.offlineRoutes
      .update(id, {
        ...updates,
        updatedAt: new Date(),
      })
      .then((count) => count > 0);
  },

  async delete(id: number): Promise<boolean> {
    return db.offlineRoutes.delete(id).then((count) => count > 0);
  },

  async deleteOldRoutes(daysOld: number): Promise<number> {
    const cutoffDate = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000);
    return db.offlineRoutes.where('savedAt').below(cutoffDate).delete();
  },
};

// ==================== AIDecisionLogs CRUD ====================

export const aiDecisionLogsCRUD = {
  async create(log: Omit<AIDecisionLog, 'id'>): Promise<number> {
    return db.aiDecisionLogs.add({
      ...log,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },

  async read(id: number): Promise<AIDecisionLog | undefined> {
    return db.aiDecisionLogs.get(id);
  },

  async readAll(): Promise<AIDecisionLog[]> {
    return db.aiDecisionLogs.toArray();
  },

  async readByUserId(userId: string): Promise<AIDecisionLog[]> {
    return db.aiDecisionLogs.where('userId').equals(userId).toArray();
  },

  async readByTimeRange(startTime: Date, endTime: Date): Promise<AIDecisionLog[]> {
    return db.aiDecisionLogs.where('timestamp').between(startTime, endTime).toArray();
  },

  async readByFeedback(feedback: 'helpful' | 'not_helpful' | 'neutral'): Promise<AIDecisionLog[]> {
    return db.aiDecisionLogs.filter((log) => log.feedback === feedback).toArray();
  },

  async update(id: number, updates: Partial<AIDecisionLog>): Promise<boolean> {
    return db.aiDecisionLogs
      .update(id, {
        ...updates,
        updatedAt: new Date(),
      })
      .then((count) => count > 0);
  },

  async delete(id: number): Promise<boolean> {
    return db.aiDecisionLogs.delete(id).then((count) => count > 0);
  },

  async deleteOldLogs(daysOld: number): Promise<number> {
    const cutoffDate = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000);
    return db.aiDecisionLogs.where('timestamp').below(cutoffDate).delete();
  },
};

// ==================== ResearchScenarios CRUD ====================

export const researchScenariosCRUD = {
  async create(scenario: Omit<ResearchScenario, 'id'>): Promise<number> {
    return db.researchScenarios.add({
      ...scenario,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },

  async read(id: number): Promise<ResearchScenario | undefined> {
    return db.researchScenarios.get(id);
  },

  async readAll(): Promise<ResearchScenario[]> {
    return db.researchScenarios.toArray();
  },

  async readByName(name: string): Promise<ResearchScenario | undefined> {
    return db.researchScenarios.where('name').equals(name).first();
  },

  async readByType(type: string): Promise<ResearchScenario[]> {
    return db.researchScenarios.where('type').equals(type).toArray();
  },

  async readByStatus(status: 'pending' | 'processing' | 'completed' | 'failed'): Promise<ResearchScenario[]> {
    return db.researchScenarios.where('status').equals(status).toArray();
  },

  async update(id: number, updates: Partial<ResearchScenario>): Promise<boolean> {
    return db.researchScenarios
      .update(id, {
        ...updates,
        updatedAt: new Date(),
      })
      .then((count) => count > 0);
  },

  async delete(id: number): Promise<boolean> {
    return db.researchScenarios.delete(id).then((count) => count > 0);
  },

  async deleteCompleted(): Promise<number> {
    return db.researchScenarios.where('status').equals('completed').delete();
  },
};

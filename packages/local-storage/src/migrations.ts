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

export interface MigrationResult {
  success: boolean;
  message: string;
  itemsProcessed: number;
  errors: string[];
}

// ==================== Migration Utilities ====================

export const migrations = {
  /**
   * Export all data from the database
   */
  async exportAll(): Promise<{
    userPreferences: UserPreference[];
    savedTrips: SavedTrip[];
    travelHistory: TravelHistory[];
    favouriteDestinations: FavouriteDestination[];
    itineraryRevisions: ItineraryRevision[];
    offlineRoutes: OfflineRoute[];
    aiDecisionLogs: AIDecisionLog[];
    researchScenarios: ResearchScenario[];
    exportedAt: string;
  }> {
    const [
      userPreferences,
      savedTrips,
      travelHistory,
      favouriteDestinations,
      itineraryRevisions,
      offlineRoutes,
      aiDecisionLogs,
      researchScenarios,
    ] = await Promise.all([
      db.userPreferences.toArray(),
      db.savedTrips.toArray(),
      db.travelHistory.toArray(),
      db.favouriteDestinations.toArray(),
      db.itineraryRevisions.toArray(),
      db.offlineRoutes.toArray(),
      db.aiDecisionLogs.toArray(),
      db.researchScenarios.toArray(),
    ]);

    return {
      userPreferences,
      savedTrips,
      travelHistory,
      favouriteDestinations,
      itineraryRevisions,
      offlineRoutes,
      aiDecisionLogs,
      researchScenarios,
      exportedAt: new Date().toISOString(),
    };
  },

  /**
   * Import data into the database
   */
  async importData(data: Awaited<ReturnType<typeof migrations.exportAll>>): Promise<MigrationResult> {
    const errors: string[] = [];
    let itemsProcessed = 0;

    try {
      await db.transaction('rw', db.tables, async () => {
        // Import user preferences
        try {
          const prefIds = await db.userPreferences.bulkAdd(data.userPreferences);
          itemsProcessed += prefIds.length;
        } catch (error) {
          errors.push(`Failed to import user preferences: ${error}`);
        }

        // Import saved trips
        try {
          const tripIds = await db.savedTrips.bulkAdd(data.savedTrips);
          itemsProcessed += tripIds.length;
        } catch (error) {
          errors.push(`Failed to import saved trips: ${error}`);
        }

        // Import travel history
        try {
          const historyIds = await db.travelHistory.bulkAdd(data.travelHistory);
          itemsProcessed += historyIds.length;
        } catch (error) {
          errors.push(`Failed to import travel history: ${error}`);
        }

        // Import favourite destinations
        try {
          const destIds = await db.favouriteDestinations.bulkAdd(data.favouriteDestinations);
          itemsProcessed += destIds.length;
        } catch (error) {
          errors.push(`Failed to import favourite destinations: ${error}`);
        }

        // Import itinerary revisions
        try {
          const revIds = await db.itineraryRevisions.bulkAdd(data.itineraryRevisions);
          itemsProcessed += revIds.length;
        } catch (error) {
          errors.push(`Failed to import itinerary revisions: ${error}`);
        }

        // Import offline routes
        try {
          const routeIds = await db.offlineRoutes.bulkAdd(data.offlineRoutes);
          itemsProcessed += routeIds.length;
        } catch (error) {
          errors.push(`Failed to import offline routes: ${error}`);
        }

        // Import AI decision logs
        try {
          const logIds = await db.aiDecisionLogs.bulkAdd(data.aiDecisionLogs);
          itemsProcessed += logIds.length;
        } catch (error) {
          errors.push(`Failed to import AI decision logs: ${error}`);
        }

        // Import research scenarios
        try {
          const scenarioIds = await db.researchScenarios.bulkAdd(data.researchScenarios);
          itemsProcessed += scenarioIds.length;
        } catch (error) {
          errors.push(`Failed to import research scenarios: ${error}`);
        }
      });

      return {
        success: errors.length === 0,
        message: `Successfully imported ${itemsProcessed} items`,
        itemsProcessed,
        errors,
      };
    } catch (error) {
      return {
        success: false,
        message: `Transaction failed: ${error}`,
        itemsProcessed,
        errors: [...errors, String(error)],
      };
    }
  },

  /**
   * Clear all data from the database
   */
  async clearAll(): Promise<MigrationResult> {
    try {
      await db.transaction('rw', db.tables, async () => {
        await Promise.all(
          db.tables.map((table) => table.clear())
        );
      });

      return {
        success: true,
        message: 'All data cleared successfully',
        itemsProcessed: 0,
        errors: [],
      };
    } catch (error) {
      return {
        success: false,
        message: `Failed to clear data: ${error}`,
        itemsProcessed: 0,
        errors: [String(error)],
      };
    }
  },

  /**
   * Migrate data from one version to another
   */
  async performMigration(
    version: 'v1' | 'v2' | 'v3',
    migrationFn: (data: Awaited<ReturnType<typeof migrations.exportAll>>) => Promise<Awaited<ReturnType<typeof migrations.exportAll>>>
  ): Promise<MigrationResult> {
    try {
      const currentData = await migrations.exportAll();
      const migratedData = await migrationFn(currentData);

      // Clear existing data
      await migrations.clearAll();

      // Import migrated data
      return await migrations.importData(migratedData);
    } catch (error) {
      return {
        success: false,
        message: `Migration failed: ${error}`,
        itemsProcessed: 0,
        errors: [String(error)],
      };
    }
  },

  /**
   * Get database statistics
   */
  async getStatistics(): Promise<{
    userPreferencesCount: number;
    savedTripsCount: number;
    travelHistoryCount: number;
    favouriteDestinationsCount: number;
    itineraryRevisionsCount: number;
    offlineRoutesCount: number;
    aiDecisionLogsCount: number;
    researchScenariosCount: number;
    totalRecords: number;
  }> {
    const [
      userPreferencesCount,
      savedTripsCount,
      travelHistoryCount,
      favouriteDestinationsCount,
      itineraryRevisionsCount,
      offlineRoutesCount,
      aiDecisionLogsCount,
      researchScenariosCount,
    ] = await Promise.all([
      db.userPreferences.count(),
      db.savedTrips.count(),
      db.travelHistory.count(),
      db.favouriteDestinations.count(),
      db.itineraryRevisions.count(),
      db.offlineRoutes.count(),
      db.aiDecisionLogs.count(),
      db.researchScenarios.count(),
    ]);

    const totalRecords =
      userPreferencesCount +
      savedTripsCount +
      travelHistoryCount +
      favouriteDestinationsCount +
      itineraryRevisionsCount +
      offlineRoutesCount +
      aiDecisionLogsCount +
      researchScenariosCount;

    return {
      userPreferencesCount,
      savedTripsCount,
      travelHistoryCount,
      favouriteDestinationsCount,
      itineraryRevisionsCount,
      offlineRoutesCount,
      aiDecisionLogsCount,
      researchScenariosCount,
      totalRecords,
    };
  },

  /**
   * Clean up old records
   */
  async cleanupOldRecords(daysOld: number = 90): Promise<MigrationResult> {
    try {
      const errors: string[] = [];
      let itemsProcessed = 0;

      const cutoffDate = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000);

      // Clean up travel history
      const historyDeleted = await db.travelHistory
        .where('createdAt')
        .below(cutoffDate)
        .delete();
      itemsProcessed += historyDeleted;

      // Clean up offline routes
      const routesDeleted = await db.offlineRoutes
        .where('createdAt')
        .below(cutoffDate)
        .delete();
      itemsProcessed += routesDeleted;

      // Clean up AI decision logs
      const logsDeleted = await db.aiDecisionLogs
        .where('createdAt')
        .below(cutoffDate)
        .delete();
      itemsProcessed += logsDeleted;

      return {
        success: true,
        message: `Cleaned up ${itemsProcessed} old records`,
        itemsProcessed,
        errors,
      };
    } catch (error) {
      return {
        success: false,
        message: `Cleanup failed: ${error}`,
        itemsProcessed: 0,
        errors: [String(error)],
      };
    }
  },

  /**
   * Validate database integrity
   */
  async validateIntegrity(): Promise<{
    isValid: boolean;
    issues: string[];
    summary: Record<string, unknown>;
  }> {
    const issues: string[] = [];

    try {
      // Check if database is accessible
      const stats = await migrations.getStatistics();

      // Validate table structure by checking counts
      if (typeof stats.totalRecords !== 'number') {
        issues.push('Could not retrieve total record count');
      }

      // Check for orphaned records (optional - implement based on your needs)
      const itineraries = await db.itineraryRevisions.toArray();
      const trips = await db.savedTrips.toArray();
      const tripIds = new Set(trips.map((trip) => trip.id));

      const orphanedItineraries = itineraries.filter((it) => !tripIds.has(it.tripId));
      if (orphanedItineraries.length > 0) {
        issues.push(`Found ${orphanedItineraries.length} orphaned itinerary revisions`);
      }

      return {
        isValid: issues.length === 0,
        issues,
        summary: stats,
      };
    } catch (error) {
      return {
        isValid: false,
        issues: [String(error)],
        summary: {},
      };
    }
  },
};

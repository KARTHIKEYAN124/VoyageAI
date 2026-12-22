import { Activity } from '@roamai/local-storage';

export interface Disruption {
  type: 'closure' | 'delay' | 'weather' | 'crowd' | 'accessibility';
  severity: 'low' | 'medium' | 'high' | 'critical';
  affectedActivities: string[];
  description: string;
  timestamp: Date;
}

export interface Context {
  currentLocation: [number, number];
  weather: string;
  time: Date;
  disruptions: Disruption[];
  budget: number;
  energy: number;
}

export type RepairStrategy = 'local' | 'partial' | 'full';

export function detectDisruptions(context: Context, itinerary: Activity[]): Disruption[] {
  const disruptions: Disruption[] = [];

  if (context.weather === 'rain') {
    disruptions.push({
      type: 'weather',
      severity: 'medium',
      affectedActivities: itinerary
        .filter(a => a.category === 'outdoor')
        .map(a => a.id),
      description: 'Heavy rainfall expected',
      timestamp: context.time
    });
  }

  if (context.energy < 20) {
    disruptions.push({
      type: 'accessibility',
      severity: 'high',
      affectedActivities: itinerary
        .filter(a => a.duration > 120)
        .map(a => a.id),
      description: 'Low energy levels',
      timestamp: context.time
    });
  }

  return disruptions;
}

export function assessDisruption(disruption: Disruption, itinerary: Activity[]): RepairStrategy {
  const affectedCount = disruption.affectedActivities.length;
  const totalActivities = itinerary.length;
  const affectedRatio = affectedCount / totalActivities;

  if (affectedRatio <= 0.15) return 'local';
  if (affectedRatio <= 0.5) return 'partial';
  return 'full';
}

export function identifyAffectedActivities(disruption: Disruption, itinerary: Activity[]): Activity[] {
  return itinerary.filter(a => disruption.affectedActivities.includes(a.id));
}

export function calculateImpact(disruption: Disruption, affected: Activity[]): number {
  const costImpact = affected.reduce((sum, a) => sum + a.estimatedCost, 0);
  const timeImpact = affected.reduce((sum, a) => sum + a.duration, 0);
  
  const severityMultiplier = {
    low: 0.1,
    medium: 0.5,
    high: 1.0,
    critical: 2.0
  };

  return (costImpact + timeImpact * 0.1) * severityMultiplier[disruption.severity];
}

export function fusionContext(signals: {
  gps: [number, number];
  weather: string;
  time: Date;
  budget: number;
  energy: number;
}): Context {
  return {
    currentLocation: signals.gps,
    weather: signals.weather,
    time: signals.time,
    disruptions: [],
    budget: signals.budget,
    energy: signals.energy
  };
}

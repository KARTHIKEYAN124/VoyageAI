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
}

export interface TripPlan {
  destination: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  interests: string[];
  accessibility: string[];
}

export interface ItineraryOption {
  activities: Activity[];
  totalCost: number;
  totalDistance: number;
  score: number;
  reasoning: string;
}

const ATTRACTION_DATA: Record<string, Activity[]> = {
  berlin: [
    {
      id: '1',
      name: 'Brandenburg Gate',
      coordinates: [52.5163, 13.3777],
      category: 'landmarks',
      startTime: new Date(),
      endTime: new Date(),
      duration: 60,
      estimatedCost: 0,
      rating: 4.8,
      description: 'Iconic Berlin landmark'
    },
    {
      id: '2',
      name: 'Pergamon Museum',
      coordinates: [52.5209, 13.3927],
      category: 'museums',
      startTime: new Date(),
      endTime: new Date(),
      duration: 180,
      estimatedCost: 14,
      rating: 4.6,
      description: 'World-class museum on Museum Island'
    }
  ],
  amsterdam: [
    {
      id: '3',
      name: 'Anne Frank House',
      coordinates: [52.3756, 4.8841],
      category: 'museums',
      startTime: new Date(),
      endTime: new Date(),
      duration: 120,
      estimatedCost: 14,
      rating: 4.7,
      description: 'Historic house and museum'
    }
  ],
  barcelona: [
    {
      id: '4',
      name: 'Sagrada Familia',
      coordinates: [41.4036, 2.1744],
      category: 'landmarks',
      startTime: new Date(),
      endTime: new Date(),
      duration: 90,
      estimatedCost: 26,
      rating: 4.8,
      description: 'Iconic Gaudí basilica'
    }
  ]
};

export function generateItineraries(plan: TripPlan): ItineraryOption[] {
  const destination = plan.destination.toLowerCase();
  const attractions = ATTRACTION_DATA[destination] || [];

  if (attractions.length === 0) {
    return [];
  }

  const filtered = attractions.filter(a => 
    plan.interests.includes(a.category) && a.estimatedCost <= plan.budget
  );

  const itinerary: ItineraryOption = {
    activities: filtered.slice(0, 3),
    totalCost: filtered.reduce((sum, a) => sum + a.estimatedCost, 0),
    totalDistance: 0,
    score: calculateScore(filtered, plan),
    reasoning: `Generated itinerary for ${destination} with ${filtered.length} activities matching your interests.`
  };

  return [itinerary];
}

function calculateScore(activities: Activity[], plan: TripPlan): number {
  let score = 0;

  const avgRating = activities.length > 0 
    ? activities.reduce((sum, a) => sum + a.rating, 0) / activities.length 
    : 0;
  score += avgRating * 20;

  const totalCost = activities.reduce((sum, a) => sum + a.estimatedCost, 0);
  const budgetScore = Math.max(0, 100 - Math.abs(totalCost - plan.budget));
  score += budgetScore * 0.3;

  return Math.min(100, score);
}

export function validateConstraints(activities: Activity[], plan: TripPlan): boolean {
  const totalCost = activities.reduce((sum, a) => sum + a.estimatedCost, 0);
  return totalCost <= plan.budget;
}

export function optimizeSchedule(activities: Activity[], startDate: Date): Activity[] {
  const sorted = [...activities].sort((a, b) => {
    const aCoords = a.coordinates;
    const bCoords = b.coordinates;
    const aDist = Math.sqrt(aCoords[0] ** 2 + aCoords[1] ** 2);
    const bDist = Math.sqrt(bCoords[0] ** 2 + bCoords[1] ** 2);
    return aDist - bDist;
  });

  let currentTime = new Date(startDate);
  currentTime.setHours(9, 0, 0, 0);

  return sorted.map(activity => ({
    ...activity,
    startTime: new Date(currentTime),
    endTime: new Date(currentTime.getTime() + activity.duration * 60000)
  })).map(activity => {
    currentTime = activity.endTime;
    currentTime.setMinutes(currentTime.getMinutes() + 30);
    return activity;
  });
}

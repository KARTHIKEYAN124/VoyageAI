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
  weatherAdjusted?: boolean;
  weatherInfo?: string;
}

const ATTRACTION_DATA: Record<string, Activity[]> = {
  berlin: [
    { id: '1', name: 'Brandenburg Gate', coordinates: [52.5163, 13.3777], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 60, estimatedCost: 0, rating: 4.8, description: 'Iconic Berlin landmark' },
    { id: '2', name: 'Pergamon Museum', coordinates: [52.5209, 13.3927], category: 'museums', startTime: new Date(), endTime: new Date(), duration: 180, estimatedCost: 14, rating: 4.6, description: 'World-class museum on Museum Island' },
    { id: '2b', name: 'Berlin Wall Memorial', coordinates: [52.5376, 13.3869], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 5, rating: 4.7, description: 'Historic Cold War site' },
    { id: '2c', name: 'Reichstag Building', coordinates: [52.5186, 13.3755], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 75, estimatedCost: 0, rating: 4.7, description: 'German parliament with glass dome' },
    { id: '2d', name: 'Checkpoint Charlie', coordinates: [52.5069, 13.3904], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 45, estimatedCost: 15, rating: 4.5, description: 'Famous Cold War crossing point' },
  ],
  amsterdam: [
    { id: '3', name: 'Anne Frank House', coordinates: [52.3756, 4.8841], category: 'museums', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 14, rating: 4.7, description: 'Historic house and museum' },
    { id: '3b', name: 'Van Gogh Museum', coordinates: [52.3584, 4.8811], category: 'museums', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 20, rating: 4.8, description: 'Worlds largest Van Gogh collection' },
    { id: '3c', name: 'Canal Cruise', coordinates: [52.3676, 4.9041], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 60, estimatedCost: 16, rating: 4.6, description: 'Scenic boat tour through canals' },
    { id: '3d', name: 'Vondelpark', coordinates: [52.3645, 4.8705], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 0, rating: 4.5, description: 'Large public park with lakes' },
  ],
  barcelona: [
    { id: '4', name: 'Sagrada Familia', coordinates: [41.4036, 2.1744], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 26, rating: 4.8, description: 'Iconic Gaudí basilica' },
    { id: '4b', name: 'Park Güell', coordinates: [41.4145, 2.1525], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 10, rating: 4.7, description: 'Colorful Gaudí-designed park' },
    { id: '4c', name: 'Gothic Quarter', coordinates: [41.3851, 2.1734], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 0, rating: 4.6, description: 'Historic medieval neighborhood' },
    { id: '4d', name: 'Beach Barceloneta', coordinates: [41.3786, 2.1902], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 0, rating: 4.4, description: 'Popular urban beach' },
  ],
  paris: [
    { id: '5', name: 'Eiffel Tower', coordinates: [48.8584, 2.2945], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 25, rating: 4.9, description: 'Iconic Paris landmark' },
    { id: '5b', name: 'Louvre Museum', coordinates: [48.8606, 2.3376], category: 'museums', startTime: new Date(), endTime: new Date(), duration: 180, estimatedCost: 17, rating: 4.8, description: 'Worlds largest art museum' },
    { id: '5c', name: 'Notre-Dame Cathedral', coordinates: [48.8530, 2.3499], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 60, estimatedCost: 0, rating: 4.7, description: 'Medieval Gothic cathedral' },
    { id: '5d', name: 'Champs-Élysées', coordinates: [48.8698, 2.3076], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 30, rating: 4.5, description: 'Famous avenue with shopping' },
  ],
  rome: [
    { id: '6', name: 'Colosseum', coordinates: [41.8902, 12.4924], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 18, rating: 4.8, description: 'Ancient Roman amphitheater' },
    { id: '6b', name: 'Vatican Museums', coordinates: [41.9064, 12.4549], category: 'museums', startTime: new Date(), endTime: new Date(), duration: 180, estimatedCost: 20, rating: 4.8, description: 'Largest Vatican art collection' },
    { id: '6c', name: 'Roman Forum', coordinates: [41.8925, 12.4858], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 13, rating: 4.6, description: 'Ancient Roman ruins' },
    { id: '6d', name: 'Trevi Fountain', coordinates: [41.9009, 12.4833], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 45, estimatedCost: 0, rating: 4.7, description: 'Baroque fountain' },
  ],
  london: [
    { id: '7', name: 'Big Ben & Houses of Parliament', coordinates: [51.4975, -0.1247], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 75, estimatedCost: 20, rating: 4.7, description: 'Iconic Gothic buildings' },
    { id: '7b', name: 'British Museum', coordinates: [51.5194, -0.1270], category: 'museums', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 0, rating: 4.8, description: 'World history and culture' },
    { id: '7c', name: 'Tower Bridge', coordinates: [51.5055, -0.0754], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 60, estimatedCost: 11, rating: 4.6, description: 'Victorian bascule bridge' },
    { id: '7d', name: 'Buckingham Palace', coordinates: [51.5007, -0.1419], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 60, estimatedCost: 0, rating: 4.5, description: 'Royal residence' },
  ],
  tokyo: [
    { id: '8', name: 'Senso-ji Temple', coordinates: [35.7148, 139.7967], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 0, rating: 4.7, description: 'Ancient Buddhist temple' },
    { id: '8b', name: 'Meiji Shrine', coordinates: [35.6762, 139.7000], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 0, rating: 4.6, description: 'Shinto shrine in forested area' },
    { id: '8c', name: 'Tokyo Tower', coordinates: [35.6586, 139.7454], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 22, rating: 4.5, description: 'Iconic red telecommunications tower' },
    { id: '8d', name: 'Shibuya Crossing', coordinates: [35.6595, 139.7004], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 45, estimatedCost: 0, rating: 4.6, description: 'Worlds busiest pedestrian crossing' },
  ],
  newyork: [
    { id: '9', name: 'Statue of Liberty', coordinates: [40.6892, -74.0445], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 24, rating: 4.8, description: 'Iconic American monument' },
    { id: '9b', name: 'Metropolitan Museum', coordinates: [40.7813, -73.9740], category: 'museums', startTime: new Date(), endTime: new Date(), duration: 150, estimatedCost: 28, rating: 4.8, description: 'Worlds largest art museum' },
    { id: '9c', name: 'Central Park', coordinates: [40.7829, -73.9654], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 0, rating: 4.7, description: 'Large urban park' },
    { id: '9d', name: 'Times Square', coordinates: [40.7580, -73.9855], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 60, estimatedCost: 0, rating: 4.4, description: 'Major commercial intersection' },
  ],
  dubai: [
    { id: '10', name: 'Burj Khalifa', coordinates: [25.1972, 55.2744], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 30, rating: 4.7, description: 'Worlds tallest building' },
    { id: '10b', name: 'Dubai Mall', coordinates: [25.1979, 55.2748], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 0, rating: 4.5, description: 'Massive shopping mall' },
    { id: '10c', name: 'Palm Jumeirah', coordinates: [25.1142, 55.1434], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 0, rating: 4.4, description: 'Man-made island resort' },
    { id: '10d', name: 'Desert Safari', coordinates: [25.0657, 55.3156], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 180, estimatedCost: 60, rating: 4.6, description: 'Dune exploration and camping' },
  ],
  sydney: [
    { id: '11', name: 'Sydney Opera House', coordinates: [-33.8568, 151.2153], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 45, rating: 4.9, description: 'Iconic architectural masterpiece' },
    { id: '11b', name: 'Bondi Beach', coordinates: [-33.8905, 151.2747], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 0, rating: 4.7, description: 'Famous sandy beach' },
    { id: '11c', name: 'Blue Mountains', coordinates: [-33.7298, 150.3135], category: 'nature', startTime: new Date(), endTime: new Date(), duration: 480, estimatedCost: 50, rating: 4.8, description: 'Mountain range with scenic views' },
    { id: '11d', name: 'Australian Museum', coordinates: [-33.8740, 151.2124], category: 'museums', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 15, rating: 4.5, description: 'Natural history and Aboriginal culture' },
  ],
  bangkok: [
    { id: '12', name: 'Grand Palace', coordinates: [13.6504, 100.4955], category: 'landmarks', startTime: new Date(), endTime: new Date(), duration: 120, estimatedCost: 15, rating: 4.8, description: 'Stunning royal palace' },
    { id: '12b', name: 'Wat Pho Temple', coordinates: [13.6461, 100.4918], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 90, estimatedCost: 5, rating: 4.7, description: 'Temple with giant reclining Buddha' },
    { id: '12c', name: 'Floating Markets', coordinates: [13.7619, 100.4109], category: 'culture', startTime: new Date(), endTime: new Date(), duration: 150, estimatedCost: 20, rating: 4.6, description: 'Traditional floating market' },
    { id: '12d', name: 'Street Food Tour', coordinates: [13.6667, 100.5000], category: 'food', startTime: new Date(), endTime: new Date(), duration: 180, estimatedCost: 25, rating: 4.8, description: 'Thai culinary experience' },
  ],
};

export function generateItineraries(plan: TripPlan): ItineraryOption[] {
  const destination = plan.destination.toLowerCase();
  const attractions = ATTRACTION_DATA[destination] || [];

  if (attractions.length === 0) {
    return [];
  }

  // If no interests selected, show all attractions
  let filtered = attractions;

  if (plan.interests && plan.interests.length > 0) {
    // Filter by interests if specified
    filtered = attractions.filter(a =>
      plan.interests.includes(a.category)
    );
  }

  // If nothing matches interests, use all attractions
  if (filtered.length === 0) {
    filtered = attractions;
  }

  // Further filter by budget - take top attractions that fit budget
  const sortedByBudget = filtered.sort((a, b) => a.estimatedCost - b.estimatedCost);
  const affordableAttractions = [];
  let totalCost = 0;

  for (const activity of sortedByBudget) {
    if (totalCost + activity.estimatedCost <= plan.budget) {
      affordableAttractions.push(activity);
      totalCost += activity.estimatedCost;
    } else if (affordableAttractions.length === 0) {
      // Add at least one even if over budget
      affordableAttractions.push(activity);
      totalCost += activity.estimatedCost;
      break;
    }
  }

  // If nothing fits, take the cheapest attractions anyway
  const activitiesToShow = affordableAttractions.length > 0 ? affordableAttractions : filtered.slice(0, 3);

  // Sort by rating
  const sortedByRating = activitiesToShow.sort((a, b) => b.rating - a.rating).slice(0, 5);

  const totalCostForShow = sortedByRating.reduce((sum, a) => sum + a.estimatedCost, 0);

  const itinerary: ItineraryOption = {
    activities: optimizeSchedule(sortedByRating, plan.startDate),
    totalCost: totalCostForShow,
    totalDistance: 0,
    score: calculateScore(sortedByRating, plan),
    reasoning: `Generated itinerary for ${destination.charAt(0).toUpperCase() + destination.slice(1)} with ${sortedByRating.length} attractions (€${totalCostForShow} total). ${plan.interests.length > 0 ? `Filtered by: ${plan.interests.join(', ')}` : 'Showing top-rated attractions'}`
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

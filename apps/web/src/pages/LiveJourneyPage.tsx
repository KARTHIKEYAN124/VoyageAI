import React, { useState, useEffect } from 'react';

interface LiveJourneyPageProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'planner' | 'live' | 'explore') => void;
}

export const LiveJourneyPage: React.FC<LiveJourneyPageProps> = () => {
  const [trip, setTrip] = useState<any>(null);
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('selectedTrip');
    if (stored) {
      setTrip(JSON.parse(stored));
    }
  }, []);

  if (!trip) {
    return <div className="live-journey-page"><p>No trip selected</p></div>;
  }

  const activities = trip.activities || [];
  const currentActivity = activities[currentActivityIndex];

  return (
    <div className="live-journey-page">
      <h1>Live Journey: {trip.destination}</h1>

      {currentActivity && (
        <div className="current-activity">
          <h2>{currentActivity.name}</h2>
          <p><strong>Category:</strong> {currentActivity.category}</p>
          <p><strong>Duration:</strong> {currentActivity.duration} minutes</p>
          <p><strong>Cost:</strong> €{currentActivity.estimatedCost}</p>
          <p><strong>Rating:</strong> ⭐ {currentActivity.rating}</p>
          <p>{currentActivity.description}</p>
        </div>
      )}

      <div className="itinerary-timeline">
        <h3>Today's Schedule</h3>
        {activities.map((activity: any, idx: number) => (
          <div key={idx} className={`timeline-item ${idx === currentActivityIndex ? 'active' : ''}`} onClick={() => setCurrentActivityIndex(idx)}>
            <div className="timeline-time">{activity.startTime?.toLocaleTimeString?.()}</div>
            <div className="timeline-activity">{activity.name}</div>
          </div>
        ))}
      </div>

      <div className="trip-metrics">
        <div className="metric">
          <span>Remaining Activities</span>
          <strong>{activities.length - currentActivityIndex - 1}</strong>
        </div>
        <div className="metric">
          <span>Progress</span>
          <strong>{((currentActivityIndex / activities.length) * 100).toFixed(0)}%</strong>
        </div>
      </div>

      <div className="journey-actions">
        <button disabled={currentActivityIndex === 0} onClick={() => setCurrentActivityIndex(Math.max(0, currentActivityIndex - 1))}>← Previous</button>
        <button disabled={currentActivityIndex === activities.length - 1} onClick={() => setCurrentActivityIndex(Math.min(activities.length - 1, currentActivityIndex + 1))}>Next →</button>
        <button className="btn-primary">Report Issue</button>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';

interface DashboardPageProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'planner' | 'live' | 'explore') => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const [trips, setTrips] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('roamai_trips');
    if (stored) {
      setTrips(JSON.parse(stored));
    }
  }, []);

  return (
    <div className="dashboard-page">
      <h1>My Trips</h1>
      <div className="dashboard-actions">
        <button className="btn-primary" onClick={() => onNavigate('planner')}>+ New Trip</button>
      </div>
      {trips.length === 0 ? (
        <div className="empty-state">
          <p>No trips planned yet.</p>
          <button className="btn-primary" onClick={() => onNavigate('planner')}>Create Your First Trip</button>
        </div>
      ) : (
        <div className="trips-grid">
          {trips.map((trip, idx) => (
            <div key={idx} className="trip-card">
              <h3>{trip.name}</h3>
              <p><strong>Destination:</strong> {trip.destination}</p>
              <button className="btn-primary" onClick={() => onNavigate('live')}>View</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { generateItineraries } from '@roamai/planning-engine';

interface PlannerPageProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'planner' | 'live' | 'explore') => void;
}

export const PlannerPage: React.FC<PlannerPageProps> = ({ onNavigate }) => {
  const [destination, setDestination] = useState('Berlin');
  const [budget, setBudget] = useState(500);
  const [interests, setInterests] = useState<string[]>(['culture']);
  const [itineraries, setItineraries] = useState<any[]>([]);

  const handleGenerate = () => {
    const plan = {
      destination,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      budget,
      interests,
      accessibility: []
    };
    const result = generateItineraries(plan);
    setItineraries(result);
  };

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="planner-page">
      <div className="planner-container">
        <h1>AI Trip Planner</h1>
        <div className="planner-form">
          <div className="form-group">
            <label>Destination</label>
            <select value={destination} onChange={(e) => setDestination(e.target.value)}>
              <option>Berlin</option>
              <option>Amsterdam</option>
              <option>Barcelona</option>
              <option>Paris</option>
              <option>Rome</option>
            </select>
          </div>

          <div className="form-group">
            <label>Budget (€)</label>
            <input type="range" min="100" max="5000" value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
            <span>{budget}€</span>
          </div>

          <div className="form-group">
            <label>Interests</label>
            <div className="interest-buttons">
              {['culture', 'food', 'nature', 'nightlife', 'museums'].map(interest => (
                <button key={interest} className={`interest-btn ${interests.includes(interest) ? 'active' : ''}`} onClick={() => toggleInterest(interest)}>
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <button className="btn-primary" onClick={handleGenerate}>Generate Itinerary</button>
        </div>

        {itineraries.length > 0 && (
          <div className="itineraries-list">
            <h2>Generated Itineraries</h2>
            {itineraries.map((itinerary, idx) => (
              <div key={idx} className="itinerary-card">
                <h3>Itinerary {idx + 1}</h3>
                <p><strong>Score:</strong> {itinerary.score.toFixed(1)}/100</p>
                <p><strong>Total Cost:</strong> €{itinerary.totalCost}</p>
                <p><strong>Activities:</strong> {itinerary.activities.length}</p>
                <button className="btn-primary" onClick={() => { localStorage.setItem('selectedTrip', JSON.stringify(itinerary)); onNavigate('live'); }}>
                  View Full Itinerary
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

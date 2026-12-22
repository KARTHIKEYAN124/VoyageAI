import React, { useState } from 'react';
import { generateItineraries } from '@roamai/planning-engine';
import { WeatherDisplay } from '../components/WeatherDisplay';

interface PlannerPageProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'planner' | 'live' | 'explore') => void;
}

export const PlannerPage: React.FC<PlannerPageProps> = ({ onNavigate }) => {
  const [destination, setDestination] = useState('Berlin');
  const [budget, setBudget] = useState(500);
  const [interests, setInterests] = useState<string[]>([]);
  const [itineraries, setItineraries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const cities = ['Berlin', 'Amsterdam', 'Barcelona', 'Paris', 'Rome', 'London', 'Tokyo', 'New York', 'Dubai', 'Sydney', 'Bangkok'];

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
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
      setLoading(false);
    }, 500);
  };

  const toggleInterest = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="planner-page">
      <div className="planner-container">
        <h1>🌍 AI Trip Planner</h1>
        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Create your perfect itinerary with AI-powered recommendations</p>

        <WeatherDisplay city={destination} />

        <div className="planner-form">
          <div className="form-group">
            <label>Destination</label>
            <select value={destination} onChange={(e) => setDestination(e.target.value)}>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Budget: €{budget}</label>
            <input
              type="range"
              min="50"
              max="5000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              style={{ width: '100%' }}
            />
            <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>€50 - €5000</span>
          </div>

          <div className="form-group">
            <label>Interests (Optional - shows all if none selected)</label>
            <div className="interest-buttons">
              {['culture', 'food', 'nature', 'landmarks', 'museums'].map(interest => (
                <button
                  key={interest}
                  className={`interest-btn ${interests.includes(interest) ? 'active' : ''}`}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <button
            className="btn-primary"
            onClick={handleGenerate}
            style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'wait' : 'pointer' }}
          >
            {loading ? '⏳ Generating...' : '✨ Generate Itinerary'}
          </button>
        </div>

        {itineraries.length > 0 && (
          <div className="itineraries-list">
            <h2>✅ Itinerary Generated!</h2>
            {itineraries.map((itinerary, idx) => (
              <div key={idx} className="itinerary-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                  <div>
                    <h3>Perfect {destination} Trip</h3>
                    <p style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                      {itinerary.reasoning}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6' }}>{itinerary.score.toFixed(0)}</div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>score</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Total Cost</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>€{itinerary.totalCost}</div>
                  </div>
                  <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem' }}>
                    <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Activities</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{itinerary.activities.length} stops</div>
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ marginBottom: '0.75rem' }}>📍 Weather-Optimized Activities</h4>
                  <div style={{ background: '#fef3c7', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem', color: '#92400e' }}>
                    ⚠️ <strong>Pro Tip:</strong> Activities are sorted by current weather suitability. Check the category to prioritize based on conditions!
                  </div>
                  <div style={{ maxHeight: '250px', overflowY: 'auto' }}>
                    {itinerary.activities.map((activity: any, i: number) => {
                      const weatherIcons: Record<string, string> = {
                        museums: '🏛️ Indoor - Perfect for any weather',
                        culture: '🏢 Mostly indoor',
                        food: '🍽️ Indoor dining',
                        landmarks: '🏰 Outdoor - Check weather',
                        nature: '🌳 Outdoor - Best when clear',
                      };
                      return (
                        <div key={i} style={{ padding: '0.75rem', background: '#f9fafb', marginBottom: '0.5rem', borderRadius: '0.25rem', fontSize: '0.9rem', borderLeft: '3px solid #3b82f6' }}>
                          <div style={{ fontWeight: '600' }}>{i + 1}. {activity.name}</div>
                          <div style={{ color: '#6b7280', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                            ⭐ {activity.rating} • €{activity.estimatedCost} • {activity.duration}min • {weatherIcons[activity.category] || activity.category}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  className="btn-primary"
                  onClick={() => {
                    localStorage.setItem('selectedTrip', JSON.stringify({ ...itinerary, destination }));
                    onNavigate('live');
                  }}
                  style={{ width: '100%' }}
                >
                  👁️ View Live Journey →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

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
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'duration'>('rating');
  const [categoryFilter, setCategoryFilter] = useState<string | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState(100);

  const cities = ['Berlin', 'Amsterdam', 'Barcelona', 'Paris', 'Rome', 'London', 'Tokyo', 'New York', 'Dubai', 'Sydney', 'Bangkok'];
  const allInterests = ['culture', 'food', 'nature', 'landmarks', 'museums'];
  const categories = ['all', 'landmarks', 'museums', 'nature', 'culture', 'food'];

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

  // Filter and sort activities
  const filteredActivities = itineraries.length > 0 ? itineraries[0].activities.filter((activity: any) => {
    // Search filter
    const matchesSearch = activity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category filter
    const matchesCategory = categoryFilter === 'all' || activity.category === categoryFilter;
    
    // Price filter
    const matchesPrice = activity.estimatedCost <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a: any, b: any) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'price':
        return a.estimatedCost - b.estimatedCost;
      case 'duration':
        return a.duration - b.duration;
      default:
        return 0;
    }
  }) : [];

  return (
    <div className="planner-page">
      <div className="planner-container">
        <h1>🌍 AI Trip Planner</h1>
        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Create your perfect itinerary with AI-powered recommendations</p>

        <WeatherDisplay city={destination} />

        {/* Main Form */}
        <div className="planner-form">
          <div className="form-group">
            <label>Destination</label>
            <select value={destination} onChange={(e) => setDestination(e.target.value)} className="filter-select">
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
            <label>Interests (Optional)</label>
            <div className="filter-buttons">
              {allInterests.map(interest => (
                <button
                  key={interest}
                  className={`filter-btn ${interests.includes(interest) ? 'active' : ''}`}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn-primary" onClick={handleGenerate} style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? '⏳ Generating...' : '✨ Generate Itinerary'}
            </button>
            <button className="btn-secondary" onClick={() => { setInterests([]); setSearchQuery(''); setCategoryFilter('all'); }}>
              🔄 Reset Filters
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        {itineraries.length > 0 && (
          <div className="search-filter-container">
            <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>🔍 Search & Filter Activities</h3>
            
            <input
              type="text"
              placeholder="Search by activity name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-box"
            />

            <div className="filter-row">
              <div className="filter-group">
                <label>Sort By:</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="filter-select">
                  <option value="rating">⭐ Highest Rated</option>
                  <option value="price">💰 Cheapest First</option>
                  <option value="duration">⏱️ Shortest Duration</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Category:</label>
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="filter-select">
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? '📍 All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Max Price: €{maxPrice}</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="filter-select"
                  style={{ padding: '0.5rem' }}
                />
              </div>
            </div>

            <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>
              📌 Found {filteredActivities.length} activity/activities matching your criteria
            </div>
          </div>
        )}

        {/* Results */}
        {itineraries.length > 0 && (
          <div className="itineraries-list">
            <h2>✅ Itinerary Generated!</h2>
            <div className="itinerary-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <div>
                  <h3>Perfect {destination} Trip</h3>
                  <p style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                    {itineraries[0].reasoning}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6' }}>{itineraries[0].score.toFixed(0)}</div>
                  <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>score</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem' }}>
                  <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Total Cost</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>€{itineraries[0].totalCost}</div>
                </div>
                <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem' }}>
                  <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Activities</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{filteredActivities.length} activities</div>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ marginBottom: '0.75rem' }}>📍 Activities ({filteredActivities.length})</h4>
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {filteredActivities.length > 0 ? (
                    filteredActivities.map((activity: any, i: number) => {
                      const weatherIcons: Record<string, string> = {
                        museums: '🏛️ Indoor - Perfect for any weather',
                        culture: '🏢 Mostly indoor',
                        food: '🍽️ Indoor dining',
                        landmarks: '🏰 Outdoor - Check weather',
                        nature: '🌳 Outdoor - Best when clear',
                      };
                      return (
                        <div key={i} style={{ padding: '1rem', background: '#f9fafb', marginBottom: '0.75rem', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
                          <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                            {i + 1}. {activity.name}
                            {activity.estimatedCost > 0 && <span style={{ float: 'right', color: '#10b981', fontWeight: 'bold' }}>💰 €{activity.estimatedCost}</span>}
                          </div>
                          <div style={{ color: '#6b7280', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                            {activity.description}
                          </div>
                          <div style={{ color: '#6b7280', fontSize: '0.85rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                            <div>⭐ Rating: {activity.rating}</div>
                            <div>⏱️ Duration: {activity.duration}min</div>
                            <div>{weatherIcons[activity.category] || activity.category}</div>
                            <div>📍 Category: {activity.category}</div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div style={{ padding: '1rem', textAlign: 'center', color: '#6b7280' }}>
                      No activities match your filters. Try adjusting your search criteria.
                    </div>
                  )}
                </div>
              </div>

              <button
                className="btn-primary"
                onClick={() => {
                  localStorage.setItem('selectedTrip', JSON.stringify({ ...itineraries[0], destination, activities: filteredActivities }));
                  onNavigate('live');
                }}
                style={{ width: '100%' }}
              >
                👁️ View Live Journey →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

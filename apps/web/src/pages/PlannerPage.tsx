import React, { useState, useMemo } from 'react';
import { generateItineraries } from '@roamai/planning-engine';
import { WeatherDisplay } from '../components/WeatherDisplay';

interface PlannerPageProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'planner' | 'live' | 'explore') => void;
}

const CITIES_BY_COUNTRY = {
  'Germany': ['Berlin'],
  'Netherlands': ['Amsterdam'],
  'Spain': ['Barcelona'],
  'France': ['Paris'],
  'Italy': ['Rome'],
  'United Kingdom': ['London'],
  'Japan': ['Tokyo'],
  'Thailand': ['Bangkok'],
  'UAE': ['Dubai'],
  'USA': ['New York'],
  'Australia': ['Sydney'],
};

const ALL_ATTRACTIONS: Record<string, any[]> = {
  berlin: [
    { id: '1', name: 'Brandenburg Gate', category: 'landmarks', cost: 0, duration: 60, rating: 4.8, description: 'Iconic Berlin landmark' },
    { id: '2', name: 'Pergamon Museum', category: 'museums', cost: 14, duration: 180, rating: 4.6, description: 'World-class museum on Museum Island' },
    { id: '2b', name: 'Berlin Wall Memorial', category: 'culture', cost: 5, duration: 90, rating: 4.7, description: 'Historic Cold War site' },
    { id: '2c', name: 'Reichstag Building', category: 'landmarks', cost: 0, duration: 75, rating: 4.7, description: 'German parliament with glass dome' },
    { id: '2d', name: 'Checkpoint Charlie', category: 'culture', cost: 15, duration: 45, rating: 4.5, description: 'Famous Cold War crossing point' },
    { id: '2e', name: 'German Historical Museum', category: 'museums', cost: 12, duration: 150, rating: 4.5, description: 'Comprehensive German history' },
    { id: '2f', name: 'Museum Island', category: 'museums', cost: 24, duration: 240, rating: 4.7, description: 'Five world-renowned museums' },
    { id: '2g', name: 'Tiergarten Park', category: 'nature', cost: 0, duration: 120, rating: 4.6, description: 'Large urban park' },
    { id: '2h', name: 'Charlottenburg Palace', category: 'landmarks', cost: 18, duration: 90, rating: 4.6, description: 'Largest palace in Berlin' },
  ],
  amsterdam: [
    { id: '3', name: 'Anne Frank House', category: 'museums', cost: 14, duration: 120, rating: 4.7, description: 'Historic house and museum' },
    { id: '3b', name: 'Van Gogh Museum', category: 'museums', cost: 20, duration: 120, rating: 4.8, description: 'Worlds largest Van Gogh collection' },
    { id: '3c', name: 'Canal Cruise', category: 'nature', cost: 16, duration: 60, rating: 4.6, description: 'Scenic boat tour through canals' },
    { id: '3d', name: 'Vondelpark', category: 'nature', cost: 0, duration: 90, rating: 4.5, description: 'Large public park with lakes' },
    { id: '3e', name: 'Rijksmuseum', category: 'museums', cost: 22, duration: 180, rating: 4.8, description: 'Netherlands greatest art museum' },
    { id: '3f', name: 'Cheese Museum', category: 'food', cost: 8, duration: 60, rating: 4.4, description: 'Traditional Dutch cheese experience' },
    { id: '3g', name: 'Red Light District Tour', category: 'culture', cost: 12, duration: 90, rating: 4.3, description: 'Historic neighborhood walking tour' },
    { id: '3h', name: 'Bike Tour', category: 'nature', cost: 25, duration: 120, rating: 4.7, description: 'Cycling through Amsterdam' },
  ],
  barcelona: [
    { id: '4', name: 'Sagrada Familia', category: 'landmarks', cost: 26, duration: 90, rating: 4.8, description: 'Iconic Gaudí basilica' },
    { id: '4b', name: 'Park Güell', category: 'nature', cost: 10, duration: 120, rating: 4.7, description: 'Colorful Gaudí-designed park' },
    { id: '4c', name: 'Gothic Quarter', category: 'culture', cost: 0, duration: 90, rating: 4.6, description: 'Historic medieval neighborhood' },
    { id: '4d', name: 'Beach Barcelonata', category: 'nature', cost: 0, duration: 120, rating: 4.4, description: 'Popular urban beach' },
    { id: '4e', name: 'Casa Batlló', category: 'landmarks', cost: 24, duration: 90, rating: 4.7, description: 'Modernist masterpiece' },
    { id: '4f', name: 'Picasso Museum', category: 'museums', cost: 12, duration: 120, rating: 4.6, description: 'Large Picasso art collection' },
    { id: '4g', name: 'Las Ramblas Street', category: 'culture', cost: 0, duration: 60, rating: 4.5, description: 'Famous tree-lined pedestrian street' },
    { id: '4h', name: 'Montjüic Cable Car', category: 'nature', cost: 15, duration: 45, rating: 4.5, description: 'Scenic views from hilltop' },
  ],
  paris: [
    { id: '5', name: 'Eiffel Tower', category: 'landmarks', cost: 25, duration: 90, rating: 4.9, description: 'Iconic Paris landmark' },
    { id: '5b', name: 'Louvre Museum', category: 'museums', cost: 17, duration: 180, rating: 4.8, description: 'Worlds largest art museum' },
    { id: '5c', name: 'Notre-Dame Cathedral', category: 'landmarks', cost: 0, duration: 60, rating: 4.7, description: 'Medieval Gothic cathedral' },
    { id: '5d', name: 'Champs-Élysées', category: 'culture', cost: 30, duration: 120, rating: 4.5, description: 'Famous avenue with shopping' },
    { id: '5e', name: 'Versailles Palace', category: 'landmarks', cost: 20, duration: 240, rating: 4.8, description: 'Magnificent royal palace' },
    { id: '5f', name: 'Arc de Triomphe', category: 'landmarks', cost: 13, duration: 60, rating: 4.6, description: 'Monumental arch' },
    { id: '5g', name: 'Seine River Cruise', category: 'nature', cost: 15, duration: 90, rating: 4.7, description: 'Boat tour of Paris landmarks' },
    { id: '5h', name: 'Montmartre District', category: 'culture', cost: 0, duration: 120, rating: 4.6, description: 'Historic artistic neighborhood' },
  ],
  rome: [
    { id: '6', name: 'Colosseum', category: 'landmarks', cost: 18, duration: 90, rating: 4.8, description: 'Ancient Roman amphitheater' },
    { id: '6b', name: 'Vatican Museums', category: 'museums', cost: 20, duration: 180, rating: 4.8, description: 'Largest Vatican art collection' },
    { id: '6c', name: 'Roman Forum', category: 'landmarks', cost: 13, duration: 90, rating: 4.6, description: 'Ancient Roman ruins' },
    { id: '6d', name: 'Trevi Fountain', category: 'landmarks', cost: 0, duration: 45, rating: 4.7, description: 'Baroque fountain' },
    { id: '6e', name: 'Pantheon', category: 'landmarks', cost: 0, duration: 60, rating: 4.8, description: 'Ancient Roman temple' },
    { id: '6f', name: 'Spanish Steps', category: 'culture', cost: 0, duration: 45, rating: 4.5, description: 'Famous staircase and meeting point' },
    { id: '6g', name: 'Sistine Chapel', category: 'landmarks', cost: 20, duration: 120, rating: 4.9, description: 'Michelangelo masterpiece' },
    { id: '6h', name: 'Borghese Gallery', category: 'museums', cost: 15, duration: 120, rating: 4.7, description: 'Art museum in villa' },
  ],
  london: [
    { id: '7', name: 'Big Ben & Houses of Parliament', category: 'landmarks', cost: 20, duration: 75, rating: 4.7, description: 'Iconic Gothic buildings' },
    { id: '7b', name: 'British Museum', category: 'museums', cost: 0, duration: 120, rating: 4.8, description: 'World history and culture' },
    { id: '7c', name: 'Tower Bridge', category: 'landmarks', cost: 11, duration: 60, rating: 4.6, description: 'Victorian bascule bridge' },
    { id: '7d', name: 'Buckingham Palace', category: 'landmarks', cost: 0, duration: 60, rating: 4.5, description: 'Royal residence' },
    { id: '7e', name: 'Tower of London', category: 'landmarks', cost: 32, duration: 120, rating: 4.7, description: 'Historic royal fortress' },
    { id: '7f', name: 'Westminster Abbey', category: 'landmarks', cost: 23, duration: 90, rating: 4.6, description: 'Gothic abbey church' },
    { id: '7g', name: 'London Eye', category: 'landmarks', cost: 29, duration: 90, rating: 4.5, description: 'Giant observation wheel' },
    { id: '7h', name: 'Piccadilly Circus', category: 'culture', cost: 0, duration: 45, rating: 4.4, description: 'Iconic public space' },
  ],
  tokyo: [
    { id: '8', name: 'Senso-ji Temple', category: 'culture', cost: 0, duration: 90, rating: 4.7, description: 'Ancient Buddhist temple' },
    { id: '8b', name: 'Meiji Shrine', category: 'culture', cost: 0, duration: 90, rating: 4.6, description: 'Shinto shrine in forested area' },
    { id: '8c', name: 'Tokyo Tower', category: 'landmarks', cost: 22, duration: 90, rating: 4.5, description: 'Iconic red telecommunications tower' },
    { id: '8d', name: 'Shibuya Crossing', category: 'culture', cost: 0, duration: 45, rating: 4.6, description: 'Worlds busiest pedestrian crossing' },
    { id: '8e', name: 'Tsukiji Outer Market', category: 'food', cost: 0, duration: 120, rating: 4.7, description: 'Fresh seafood market' },
    { id: '8f', name: 'teamLab Borderless', category: 'museums', cost: 32, duration: 180, rating: 4.8, description: 'Digital art museum' },
    { id: '8g', name: 'Akihabara District', category: 'culture', cost: 0, duration: 90, rating: 4.5, description: 'Electronics and anime district' },
    { id: '8h', name: 'Harajuku Street Style', category: 'culture', cost: 0, duration: 60, rating: 4.4, description: 'Youth fashion and culture' },
  ],
  bangkok: [
    { id: '12', name: 'Grand Palace', category: 'landmarks', cost: 15, duration: 120, rating: 4.8, description: 'Stunning royal palace' },
    { id: '12b', name: 'Wat Pho Temple', category: 'culture', cost: 5, duration: 90, rating: 4.7, description: 'Temple with giant reclining Buddha' },
    { id: '12c', name: 'Floating Markets', category: 'culture', cost: 20, duration: 150, rating: 4.6, description: 'Traditional floating market' },
    { id: '12d', name: 'Street Food Tour', category: 'food', cost: 25, duration: 180, rating: 4.8, description: 'Thai culinary experience' },
    { id: '12e', name: 'Wat Saket', category: 'culture', cost: 3, duration: 75, rating: 4.6, description: 'Golden Mount temple' },
    { id: '12f', name: 'Damnoen Saduak Market', category: 'culture', cost: 35, duration: 180, rating: 4.5, description: 'Famous floating market' },
    { id: '12g', name: 'Muay Thai Training', category: 'culture', cost: 40, duration: 120, rating: 4.7, description: 'Traditional boxing experience' },
    { id: '12h', name: 'Chao Phraya River Dinner', category: 'food', cost: 45, duration: 150, rating: 4.6, description: 'Dinner cruise with views' },
  ],
  dubai: [
    { id: '10', name: 'Burj Khalifa', category: 'landmarks', cost: 30, duration: 90, rating: 4.7, description: 'Worlds tallest building' },
    { id: '10b', name: 'Dubai Mall', category: 'culture', cost: 0, duration: 120, rating: 4.5, description: 'Massive shopping mall' },
    { id: '10c', name: 'Palm Jumeirah', category: 'nature', cost: 0, duration: 90, rating: 4.4, description: 'Man-made island resort' },
    { id: '10d', name: 'Desert Safari', category: 'nature', cost: 60, duration: 180, rating: 4.6, description: 'Dune exploration and camping' },
    { id: '10e', name: 'Gold Souk', category: 'culture', cost: 0, duration: 90, rating: 4.5, description: 'Traditional gold market' },
    { id: '10f', name: 'Dubai Fountain Show', category: 'culture', cost: 0, duration: 30, rating: 4.6, description: 'Musical water fountain display' },
    { id: '10g', name: 'Ski Dubai', category: 'nature', cost: 75, duration: 180, rating: 4.5, description: 'Indoor ski resort' },
    { id: '10h', name: 'Deira Old Souk', category: 'culture', cost: 0, duration: 120, rating: 4.4, description: 'Historic trading district' },
  ],
  newyork: [
    { id: '9', name: 'Statue of Liberty', category: 'landmarks', cost: 24, duration: 120, rating: 4.8, description: 'Iconic American monument' },
    { id: '9b', name: 'Metropolitan Museum', category: 'museums', cost: 28, duration: 150, rating: 4.8, description: 'Worlds largest art museum' },
    { id: '9c', name: 'Central Park', category: 'nature', cost: 0, duration: 120, rating: 4.7, description: 'Large urban park' },
    { id: '9d', name: 'Times Square', category: 'landmarks', cost: 0, duration: 60, rating: 4.4, description: 'Major commercial intersection' },
    { id: '9e', name: 'Empire State Building', category: 'landmarks', cost: 29, duration: 90, rating: 4.7, description: 'Art Deco skyscraper' },
    { id: '9f', name: 'Natural History Museum', category: 'museums', cost: 28, duration: 150, rating: 4.7, description: 'Dinosaurs and nature exhibits' },
    { id: '9g', name: 'Brooklyn Bridge Walk', category: 'nature', cost: 0, duration: 60, rating: 4.8, description: 'Iconic bridge crossing' },
    { id: '9h', name: 'Broadway Show', category: 'culture', cost: 85, duration: 180, rating: 4.8, description: 'World-class theatrical performance' },
  ],
  sydney: [
    { id: '11', name: 'Sydney Opera House', category: 'landmarks', cost: 45, duration: 90, rating: 4.9, description: 'Iconic architectural masterpiece' },
    { id: '11b', name: 'Bondi Beach', category: 'nature', cost: 0, duration: 120, rating: 4.7, description: 'Famous sandy beach' },
    { id: '11c', name: 'Blue Mountains', category: 'nature', cost: 50, duration: 480, rating: 4.8, description: 'Mountain range with scenic views' },
    { id: '11d', name: 'Australian Museum', category: 'museums', cost: 15, duration: 120, rating: 4.5, description: 'Natural history and Aboriginal culture' },
    { id: '11e', name: 'Harbour Bridge Climb', category: 'landmarks', cost: 68, duration: 180, rating: 4.8, description: 'Climb iconic bridge' },
    { id: '11f', name: 'Taronga Zoo', category: 'nature', cost: 50, duration: 180, rating: 4.7, description: 'Zoo with harbor views' },
    { id: '11g', name: 'Manly Beach Coastal Walk', category: 'nature', cost: 0, duration: 120, rating: 4.8, description: 'Scenic beach to beach walk' },
    { id: '11h', name: 'Royal Botanic Garden', category: 'nature', cost: 0, duration: 90, rating: 4.6, description: 'Beautiful botanical gardens' },
  ],
};

export const PlannerPage: React.FC<PlannerPageProps> = ({ onNavigate }) => {
  const [selectedCountry, setSelectedCountry] = useState('Germany');
  const [destination, setDestination] = useState('Berlin');
  const [budget, setBudget] = useState(500);
  const [interests, setInterests] = useState<string[]>([]);
  const [itineraries, setItineraries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'duration'>('rating');
  const [categoryFilter, setCategoryFilter] = useState<string | 'all'>('all');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100);
  const [showAllAttractions, setShowAllAttractions] = useState(true);

  const allInterests = ['culture', 'food', 'nature', 'landmarks', 'museums'];
  const categories = ['all', 'landmarks', 'museums', 'nature', 'culture', 'food'];
  const countries = Object.keys(CITIES_BY_COUNTRY);

  const handleCountryChange = (country: string) => {
    setSelectedCountry(country);
    const cities = CITIES_BY_COUNTRY[country];
    setDestination(cities[0]);
  };

  const handleGeneratePlan = () => {
    setShowAllAttractions(false);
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

  // Get all attractions for current city
  const cityKey = destination.toLowerCase();
  const allCityAttractions = ALL_ATTRACTIONS[cityKey] || [];

  // Filter attractions by price range and other criteria
  const filteredAttractions = allCityAttractions.filter((activity: any) => {
    const matchesSearch = activity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || activity.category === categoryFilter;
    const matchesPrice = activity.cost >= minPrice && activity.cost <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a: any, b: any) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'price':
        return a.cost - b.cost;
      case 'duration':
        return a.duration - b.duration;
      default:
        return 0;
    }
  });

  // Filter itinerary activities
  const itineraryActivities = itineraries.length > 0 ? itineraries[0].activities.filter((activity: any) => {
    const matchesSearch = activity.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || activity.category === categoryFilter;
    return matchesSearch && matchesCategory;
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

        {/* Country & City Selection */}
        <div className="planner-form">
          <div className="form-group">
            <label>Country</label>
            <select value={selectedCountry} onChange={(e) => handleCountryChange(e.target.value)} className="filter-select">
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>City</label>
            <select value={destination} onChange={(e) => setDestination(e.target.value)} className="filter-select">
              {CITIES_BY_COUNTRY[selectedCountry].map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Budget: €{budget}</label>
            <input type="range" min="50" max="5000" value={budget} onChange={(e) => setBudget(Number(e.target.value))} style={{ width: '100%' }} />
            <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>€50 - €5000</span>
          </div>

          <div className="form-group">
            <label>Interests (Optional)</label>
            <div className="filter-buttons">
              {allInterests.map(interest => (
                <button key={interest} className={`filter-btn ${interests.includes(interest) ? 'active' : ''}`} onClick={() => toggleInterest(interest)}>
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn-primary" onClick={handleGeneratePlan} style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? '⏳ GENERATING...' : '✨ GENERATE ITINERARY'}
            </button>
            <button className="btn-secondary" onClick={() => { setInterests([]); setSearchQuery(''); setCategoryFilter('all'); }}>
              🔄 RESET FILTERS
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="search-filter-container">
          <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>🔍 Search & Filter {showAllAttractions ? 'All Attractions' : 'Itinerary'}</h3>

          <input type="text" placeholder="Search by name or description..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-box" />

          <div className="filter-row">
            <div className="filter-group">
              <label>Sort By:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="filter-select">
                <option value="rating">⭐ HIGHEST RATED</option>
                <option value="price">💰 CHEAPEST FIRST</option>
                <option value="duration">⏱️ SHORTEST DURATION</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Category:</label>
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="filter-select">
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? '📍 ALL CATEGORIES' : cat.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {showAllAttractions && (
              <>
                <div className="filter-group">
                  <label>Min Price: €{minPrice}</label>
                  <input type="range" min="0" max="100" value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} className="filter-select" style={{ padding: '0.5rem', cursor: 'pointer' }} />
                </div>
                <div className="filter-group">
                  <label>Max Price: €{maxPrice}</label>
                  <input type="range" min="0" max="100" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="filter-select" style={{ padding: '0.5rem', cursor: 'pointer' }} />
                </div>
              </>
            )}

            <div className="filter-group">
              <label>Results:</label>
              <div style={{ padding: '0.75rem', background: '#f3f4f6', borderRadius: '0.5rem', textAlign: 'center', fontWeight: '600', color: '#3b82f6' }}>
                📌 {showAllAttractions ? filteredAttractions.length : itineraryActivities.length} items
              </div>
            </div>
          </div>
        </div>

        {/* All Attractions List */}
        {showAllAttractions && (
          <div className="itineraries-list">
            <h2>📍 All Attractions in {destination} (€{minPrice} - €{maxPrice})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
              {filteredAttractions.length > 0 ? (
                filteredAttractions.map((attraction: any, i: number) => (
                  <div key={i} style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
                    <div style={{ fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                      {attraction.name}
                      {attraction.cost > 0 && <span style={{ float: 'right', color: '#10b981', fontSize: '0.9rem' }}>💰 €{attraction.cost}</span>}
                      {attraction.cost === 0 && <span style={{ float: 'right', color: '#10b981', fontSize: '0.9rem' }}>✓ FREE</span>}
                    </div>
                    <div style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                      {attraction.description}
                    </div>
                    <div style={{ color: '#6b7280', fontSize: '0.85rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                      <div>⭐ {attraction.rating}</div>
                      <div>⏱️ {attraction.duration}min</div>
                      <div>🏷️ {attraction.category.toUpperCase()}</div>
                      <div>💵 €{attraction.cost}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ gridColumn: '1/-1', padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
                  No attractions match your filters (Price range: €{minPrice} - €{maxPrice})
                </div>
              )}
            </div>
          </div>
        )}

        {/* Generated Itinerary */}
        {!showAllAttractions && itineraries.length > 0 && (
          <div className="itineraries-list">
            <h2>✅ Your AI-Generated Itinerary</h2>
            <div className="itinerary-card">
              <div style={{ marginBottom: '1rem' }}>
                <h3>Perfect {destination} Trip</h3>
                <p style={{ color: '#6b7280' }}>{itineraries[0].reasoning}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem' }}>
                  <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Total Cost</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>€{itineraries[0].totalCost}</div>
                </div>
                <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem' }}>
                  <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Activities</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{itineraryActivities.length}</div>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h4>📍 Activities ({itineraryActivities.length})</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                  {itineraryActivities.map((activity: any, i: number) => (
                    <div key={i} style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
                      <div style={{ fontWeight: '700', marginBottom: '0.25rem' }}>
                        {activity.name}
                        {activity.estimatedCost > 0 && <span style={{ float: 'right', color: '#10b981' }}>💰 €{activity.estimatedCost}</span>}
                      </div>
                      <div style={{ color: '#6b7280', fontSize: '0.85rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <div>⭐ {activity.rating}</div>
                        <div>⏱️ {activity.duration}min</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="btn-primary" onClick={() => { localStorage.setItem('selectedTrip', JSON.stringify({ ...itineraries[0], destination, activities: itineraryActivities })); onNavigate('live'); }} style={{ width: '100%' }}>
                👁️ VIEW LIVE JOURNEY →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

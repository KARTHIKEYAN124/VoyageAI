import React, { useState } from 'react';

interface ExplorePageProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'planner' | 'live' | 'explore') => void;
}

export const ExplorePage: React.FC<ExplorePageProps> = ({ onNavigate }) => {
  const [selectedCity, setSelectedCity] = useState('berlin');

  const cities = [
    { id: 'berlin', name: 'Berlin', country: 'Germany', image: '🏛️', attractions: 5 },
    { id: 'amsterdam', name: 'Amsterdam', country: 'Netherlands', image: '🚲', attractions: 4 },
    { id: 'barcelona', name: 'Barcelona', country: 'Spain', image: '🏖️', attractions: 4 },
    { id: 'paris', name: 'Paris', country: 'France', image: '🗼', attractions: 4 },
    { id: 'rome', name: 'Rome', country: 'Italy', image: '🏛️', attractions: 4 },
    { id: 'london', name: 'London', country: 'United Kingdom', image: '👑', attractions: 4 },
    { id: 'tokyo', name: 'Tokyo', country: 'Japan', image: '🗾', attractions: 4 },
    { id: 'newyork', name: 'New York', country: 'USA', image: '🗽', attractions: 4 },
    { id: 'dubai', name: 'Dubai', country: 'UAE', image: '🏙️', attractions: 4 },
    { id: 'sydney', name: 'Sydney', country: 'Australia', image: '🦘', attractions: 4 },
    { id: 'bangkok', name: 'Bangkok', country: 'Thailand', image: '🏯', attractions: 4 },
  ];

  return (
    <div className="explore-page">
      <h1>Explore Destinations</h1>
      <div className="cities-grid">
        {cities.map(city => (
          <div key={city.id} className={`city-card ${selectedCity === city.id ? 'selected' : ''}`} onClick={() => setSelectedCity(city.id)}>
            <div className="city-emoji">{city.image}</div>
            <h3>{city.name}</h3>
            <p>{city.country}</p>
            <span className="attractions-count">{city.attractions} attractions</span>
          </div>
        ))}
      </div>
      <div className="city-details">
        {cities.find(c => c.id === selectedCity) && (
          <>
            <h2>{cities.find(c => c.id === selectedCity)?.name}</h2>
            <button className="btn-primary" onClick={() => onNavigate('planner')}>Plan a Trip Here</button>
          </>
        )}
      </div>
    </div>
  );
};

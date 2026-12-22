import React from 'react';

interface LandingPageProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'planner' | 'live' | 'explore') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="landing-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Intelligent Travel Planning</h1>
          <p>Plan smarter trips with real-time adaptive itineraries and AI-powered recommendations.</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => onNavigate('planner')}>Plan Your Trip</button>
            <button className="btn-secondary" onClick={() => onNavigate('explore')}>Explore Destinations</button>
          </div>
        </div>
        <div className="hero-image"><div className="placeholder">🗺️</div></div>
      </section>

      <section className="features">
        <h2>Why VoyageAI?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="icon">🤖</div>
            <h3>AI-Powered Planning</h3>
            <p>Personalized itineraries tailored to your preferences, budget, and style.</p>
          </div>
          <div className="feature-card">
            <div className="icon">🔄</div>
            <h3>Real-Time Adaptation</h3>
            <p>Automatic rerouting when disruptions occur—weather, closures, or crowds.</p>
          </div>
          <div className="feature-card">
            <div className="icon">📱</div>
            <h3>Works Offline</h3>
            <p>Download city data and plan trips without internet connection.</p>
          </div>
          <div className="feature-card">
            <div className="icon">🌍</div>
            <h3>Global Coverage</h3>
            <p>Support for major cities worldwide with real attraction data.</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Plan Your Adventure?</h2>
        <button className="btn-primary" onClick={() => onNavigate('planner')}>Get Started Now</button>
      </section>
    </div>
  );
};

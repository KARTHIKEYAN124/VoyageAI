import { useState } from 'react';
import './App.css';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { PlannerPage } from './pages/PlannerPage';
import { LiveJourneyPage } from './pages/LiveJourneyPage';
import { ExplorePage } from './pages/ExplorePage';

type Page = 'landing' | 'dashboard' | 'planner' | 'live' | 'explore';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentPage} />;
      case 'planner':
        return <PlannerPage onNavigate={setCurrentPage} />;
      case 'live':
        return <LiveJourneyPage onNavigate={setCurrentPage} />;
      case 'explore':
        return <ExplorePage onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar-brand">🌍 VoyageAI</div>
        <div className="navbar-links">
          <button onClick={() => setCurrentPage('landing')}>Home</button>
          <button onClick={() => setCurrentPage('explore')}>Explore</button>
          <button onClick={() => setCurrentPage('dashboard')}>Trips</button>
        </div>
      </nav>
      <main className="page-container">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;

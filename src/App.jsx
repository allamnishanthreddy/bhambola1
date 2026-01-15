import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TargetAudience from './components/TargetAudience';
import AIGameMaster from './components/AIGameMaster';
import GameRules from './components/GameRules';
import CommunityEvents from './components/CommunityEvents';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Target Audience Section */}
      <TargetAudience />

      {/* AI Game Master Section */}
      <AIGameMaster />

      {/* Game Rules Section */}
      <GameRules />

      {/* Community Events Section */}
      <CommunityEvents />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;


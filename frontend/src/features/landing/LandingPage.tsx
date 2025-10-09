import React from 'react';
import Hero from './Hero';
import Features from './Features';
import CallToAction from './CallToAction';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-purple-700">
      <Hero />
      <Features />
      <CallToAction />
    </div>
  );
};

export default LandingPage;
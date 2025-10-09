import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/hooks/useAuth';

const CallToAction: React.FC = () => {
  const { user } = useAuth();

  if (user) {
    return (
      <section className="px-5 py-20 bg-gradient-to-r from-gray-800 to-gray-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Organize Your Collection?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Start adding cards to your collection and track your Pokémon journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/collection" 
              className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5 transform"
            >
              Go to My Collection
            </Link>
            <Link 
              to="/search" 
              className="inline-block px-8 py-4 bg-transparent text-blue-200 font-semibold rounded-lg border-2 border-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-0.5 transform"
            >
              Search for Cards
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-5 py-20 bg-gradient-to-r from-gray-800 to-gray-600 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
          Ready to Start Your Collection Journey?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of collectors who trust us to manage their Pokémon card collections.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <Link 
            to="/auth/register" 
            className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5 transform"
          >
            Create Free Account
          </Link>
          <Link 
            to="/auth/login" 
            className="inline-block px-8 py-4 bg-transparent text-blue-200 font-semibold rounded-lg border-2 border-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-0.5 transform"
          >
            Sign In
          </Link>
        </div>
        <p className="text-sm opacity-70 mt-4">
          No credit card required • Free forever • 
          <Link to="/search" className="text-blue-300 hover:underline ml-1">
            Browse cards without signing up
          </Link>
        </p>
      </div>
    </section>
  );
};

export default CallToAction;
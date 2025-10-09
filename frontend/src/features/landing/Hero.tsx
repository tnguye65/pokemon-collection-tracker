import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/hooks/useAuth';

const Hero: React.FC = () => {
  const { user } = useAuth();

  return (
    <section className="px-5 py-20 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-15 items-center">
        <div className="max-w-lg">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Track Your Pokémon Card Collection
          </h1>
          <p className="text-xl mb-8 leading-relaxed opacity-90">
            Organize, manage, and showcase your Pokémon trading card collection with ease. 
            Search through thousands of cards, track your inventory, and never lose track of your valuable cards again.
          </p>
          <div className="flex flex-wrap gap-4">
            {user ? (
              <>
                <Link 
                  to="/collection" 
                  className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5 transform"
                >
                  View My Collection
                </Link>
                <Link 
                  to="/search" 
                  className="inline-block px-6 py-3 bg-transparent text-blue-200 font-semibold rounded-lg border-2 border-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-0.5 transform"
                >
                  Search Cards
                </Link>
              </>
            ) : (
              <>
                <Link 
                  to="/search" 
                  className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5 transform"
                >
                  Browse Cards
                </Link>
                <Link 
                  to="/register" 
                  className="inline-block px-6 py-3 bg-transparent text-blue-200 font-semibold rounded-lg border-2 border-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-0.5 transform"
                >
                  Start Collecting
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="flex justify-center items-center lg:justify-end">
          <img 
            src="/src/assets/placeholder.png" 
            alt="Pokémon cards collection" 
            className="max-w-full h-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
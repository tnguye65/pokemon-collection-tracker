import React from 'react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '🔍',
    title: 'Card Search',
    description: 'Search through thousands of Pokémon cards with advanced filters and detailed information.'
  },
  {
    icon: '📊',
    title: 'Collection Tracking',
    description: 'Keep track of your cards, quantities, conditions, and estimated values.'
  },
  {
    icon: '📈',
    title: 'Portfolio Statistics',
    description: 'View detailed statistics about your collection value and growth over time.'
  },
  {
    icon: '🏷️',
    title: 'Condition Management',
    description: 'Track the condition of each card to maintain accurate collection values.'
  },
  {
    icon: '📱',
    title: 'Mobile Friendly',
    description: 'Access your collection anywhere with our responsive mobile design.'
  },
  {
    icon: '🔒',
    title: 'Secure & Private',
    description: 'Your collection data is securely stored and only visible to you.'
  }
];

const Features: React.FC = () => {
  return (
    <section className="px-5 py-20 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-15">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
            Everything You Need to Manage Your Collection
          </h2>
          <p className="text-xl text-gray-600">
            Powerful tools designed specifically for Pokémon card collectors
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="text-center p-8 bg-gray-50 rounded-xl hover:transform hover:-translate-y-1 transition-all duration-300 hover:shadow-lg"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
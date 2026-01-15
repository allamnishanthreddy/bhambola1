import React from 'react';
import { Home, Users, Building, Briefcase, Heart } from 'lucide-react';

const TargetAudience = () => {
  const audiences = [
    {
      icon: <Home size={40} />,
      title: 'Kitty Parties',
      description: 'Perfect for ladies\' gatherings with fun games that bring everyone together',
      gradient: 'from-pink-400 to-pink-600'
    },
    {
      icon: <Users size={40} />,
      title: 'Get-togethers',
      description: 'Make your reunions and catchups more exciting with interactive games',
      gradient: 'from-purple-400 to-purple-600'
    },
    {
      icon: <Building size={40} />,
      title: 'Gated Communities',
      description: 'Build stronger bonds with neighbors through friendly community competitions',
      gradient: 'from-blue-400 to-blue-600'
    },
    {
      icon: <Briefcase size={40} />,
      title: 'Office Colleagues',
      description: 'Break the ice and boost team spirit with engaging office games',
      gradient: 'from-indigo-400 to-indigo-600'
    },
    {
      icon: <Heart size={40} />,
      title: 'Family Events',
      description: 'Create unforgettable family moments with games for all ages',
      gradient: 'from-orange-400 to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Perfect for Every Gathering</h2>
          <p className="section-subtitle">
            BHAMBOLA brings people together wherever they are. Whether it's a family 
            reunion or office party, we have the perfect game for you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${audience.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Icon Circle */}
              <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${audience.gradient} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                {audience.icon}
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2 group-hover:text-primary-red transition-colors">
                {audience.title}
              </h3>
              <p className="text-gray-600 text-center text-sm">
                {audience.description}
              </p>
              
              {/* Decorative element */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-accent-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="btn-primary">
            Find Your Perfect Game
          </button>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;


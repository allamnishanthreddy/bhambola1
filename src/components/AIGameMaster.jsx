import React from 'react';
import { Bot, Shield, Clock, Eye, ArrowRight } from 'lucide-react';

const AIGameMaster = () => {
  const features = [
    {
      icon: <Shield size={32} />,
      title: 'Fair Play Guaranteed',
      description: 'AI ensures 100% fair gameplay with transparent algorithms and randomized outcomes',
      color: 'bg-green-500'
    },
    {
      icon: <Clock size={32} />,
      title: 'Auto-Play for Inactive Players',
      description: 'Never lose your turn! AI automatically plays for players who go inactive',
      color: 'bg-blue-500'
    },
    {
      icon: <Eye size={32} />,
      title: 'Transparent Actions',
      description: 'Every AI action is logged and visible. No hidden moves or surprises',
      color: 'bg-purple-500'
    },
    {
      icon: <Bot size={32} />,
      title: 'Smart Matchmaking',
      description: 'AI pairs you with players of similar skill levels for balanced competitions',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary-red/10 text-primary-red rounded-full px-4 py-2 mb-4">
            <Bot className="mr-2" size={20} />
            <span className="font-medium">Powered by Advanced AI</span>
          </div>
          <h2 className="section-title">AI Bot Game Master</h2>
          <p className="section-subtitle">
            Experience seamless gaming with our intelligent AI system that ensures fair play, 
            auto-plays for inactive players, and maintains complete transparency.
          </p>
        </div>

        {/* Main AI Feature Card */}
        <div className="bg-gradient-to-br from-primary-red via-primary-dark to-red-900 rounded-3xl p-8 md:p-12 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl"></div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Your Intelligent Gaming Companion
              </h3>
              <p className="text-lg text-white/90 mb-6">
                Our advanced AI Game Master monitors every game, ensures fair play, 
                and keeps the excitement going even when players step away.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Real-time game monitoring',
                  'Instant dispute resolution',
                  'Smart player matching',
                  '24/7 game availability'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-white/90">
                    <span className="w-6 h-6 bg-accent-gold rounded-full flex items-center justify-center mr-3 text-primary-dark font-bold text-sm">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn-primary bg-accent-gold text-primary-dark hover:bg-white flex items-center">
                Learn More About AI Support
                <ArrowRight className="ml-2" size={20} />
              </button>
            </div>
            
            {/* AI Illustration */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 bg-white/10 backdrop-blur rounded-full flex items-center justify-center">
                  <Bot size={100} className="text-accent-gold animate-pulse" />
                </div>
                <div className="absolute -top-4 -right-4 bg-accent-gold text-primary-dark font-bold px-4 py-2 rounded-full shadow-lg">
                  AI Powered
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white text-primary-red font-bold px-4 py-2 rounded-full shadow-lg">
                  24/7 Active
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
            >
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-red transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIGameMaster;


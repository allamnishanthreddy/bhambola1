import React, { useState } from 'react';
import { BookOpen, X, ChevronDown, ChevronUp } from 'lucide-react';

const GameRules = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);

  const rules = [
    {
      title: 'Joining a Game',
      items: [
        'Download the BHAMBOLA app from Play Store or App Store',
        'Create your account with valid phone number',
        'Browse available games or create your own room',
        'Share room code with friends & family to join'
      ]
    },
    {
      title: 'Game Setup',
      items: [
        'Minimum 2 players required to start a game',
        'Maximum players vary by game type (2-8 players)',
        'Each player gets equal turns and opportunities',
        'AI bot joins if players are less than required minimum'
      ]
    },
    {
      title: 'Playing the Game',
      items: [
        'Follow the on-screen instructions for each game',
        'Complete your turn within the time limit (30 seconds)',
        'AI automatically plays for inactive players',
        'All moves are recorded for transparency'
      ]
    },
    {
      title: 'Winning & Rewards',
      items: [
        'The player with highest score wins the game',
        'Winner receives BHAMBOLA coins and badges',
        'Weekly tournaments with bigger prizes',
        'Leaderboards track top performers'
      ]
    },
    {
      title: 'Fair Play Rules',
      items: [
        'No cheating or exploiting game bugs',
        'No multiple accounts per player',
        'Respect other players at all times',
        'Report issues to our support team'
      ]
    }
  ];

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <section id="rules" className="py-20 bg-gradient-to-br from-accent-light to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">Game Rules</h2>
          <p className="section-subtitle">
            Everything you need to know to start playing BHAMBOLA games with your community
          </p>
        </div>

        {/* CTA Button */}
        <div className="text-center mb-12">
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary inline-flex items-center"
          >
            <BookOpen className="mr-2" size={24} />
            Game Rules – Tap Here
          </button>
        </div>

        {/* Quick Rules Preview */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-primary-red rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">2-8</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Players</h3>
            <p className="text-gray-600 text-sm">Play with 2 to 8 players per game</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-dark font-bold text-2xl">30s</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Turn Timer</h3>
            <p className="text-gray-600 text-sm">Quick 30-second turns per player</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">🎁</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Rewards</h3>
            <p className="text-gray-600 text-sm">Win coins, badges & prizes</p>
          </div>
        </div>
      </div>

      {/* Rules Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden animate-float">
            {/* Modal Header */}
            <div className="bg-primary-red p-6 flex justify-between items-center">
              <div className="flex items-center">
                <BookOpen className="text-white mr-3" size={28} />
                <h2 className="text-2xl font-bold text-white">Complete Game Rules</h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X size={28} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="space-y-4">
                {rules.map((rule, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full px-6 py-4 bg-gray-50 flex justify-between items-center hover:bg-gray-100 transition-colors"
                    >
                      <span className="font-bold text-gray-900">{rule.title}</span>
                      {activeAccordion === index ? (
                        <ChevronUp className="text-primary-red" size={20} />
                      ) : (
                        <ChevronDown className="text-gray-400" size={20} />
                      )}
                    </button>
                    {activeAccordion === index && (
                      <div className="p-6 bg-white">
                        <ul className="space-y-3">
                          {rule.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start">
                              <span className="w-6 h-6 bg-primary-red/10 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                                <span className="w-2 h-2 bg-primary-red rounded-full"></span>
                              </span>
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gray-50 border-t">
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full btn-primary"
              >
                Got It! Let's Play
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GameRules;


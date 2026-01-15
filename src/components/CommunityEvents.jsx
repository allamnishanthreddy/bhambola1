import React from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';

const CommunityEvents = () => {
  const events = [
    {
      id: 1,
      title: 'BHAMBOLA Championship 2024',
      type: 'Tournament',
      date: 'Every Saturday',
      time: '6:00 PM - 9:00 PM',
      location: 'Online',
      participants: '500+ Players',
      prize: '₹10,000 Prize Pool',
      image: '🏆',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      id: 2,
      title: 'Ladies Kitty Party Special',
      type: 'Community Event',
      date: 'Every Sunday',
      time: '4:00 PM - 7:00 PM',
      location: 'Online',
      participants: '200+ Players',
      prize: 'Special Badges',
      image: '🎉',
      color: 'from-pink-400 to-purple-500'
    },
    {
      id: 3,
      title: 'Family Fun Weekend',
      type: 'Family Event',
      date: 'Saturday & Sunday',
      time: '11:00 AM - 2:00 PM',
      location: 'Online',
      participants: 'All Ages',
      prize: 'Family Packs',
      image: '👨‍👩‍👧‍👦',
      color: 'from-green-400 to-teal-500'
    },
    {
      id: 4,
      title: 'Office League Finals',
      type: 'Corporate Event',
      date: 'Last Friday of Month',
      time: '7:00 PM - 10:00 PM',
      location: 'Online',
      participants: 'Team Based',
      prize: 'Team Trophies',
      image: '💼',
      color: 'from-blue-400 to-indigo-500'
    }
  ];

  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-accent-gold/20 text-primary-dark rounded-full px-4 py-2 mb-4">
            <Calendar className="mr-2" size={20} />
            <span className="font-medium">Join the Fun</span>
          </div>
          <h2 className="section-title">Upcoming Community Connect Events – This Month</h2>
          <p className="section-subtitle">
            Participate in exciting community events, win prizes, and connect with players from across the country!
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-primary-red/20"
            >
              {/* Event Image/Badge */}
              <div className={`h-32 bg-gradient-to-br ${event.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <span className="text-6xl filter drop-shadow-lg">{event.image}</span>
                <div className="absolute top-4 right-4 bg-white/90 text-primary-dark font-bold px-3 py-1 rounded-full text-sm">
                  {event.type}
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-red transition-colors">
                  {event.title}
                </h3>

                {/* Event Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="mr-3 text-primary-red" size={18} />
                    <span className="text-sm">{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="mr-3 text-primary-red" size={18} />
                    <span className="text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="mr-3 text-primary-red" size={18} />
                    <span className="text-sm">{event.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="mr-3 text-primary-red" size={18} />
                    <span className="text-sm">{event.participants}</span>
                  </div>
                </div>

                {/* Prize Badge */}
                <div className="bg-accent-gold/10 rounded-xl p-3 mb-4">
                  <p className="text-primary-dark font-semibold text-sm">
                    🎁 {event.prize}
                  </p>
                </div>

                {/* CTA */}
                <button className="w-full py-3 bg-primary-red text-white font-bold rounded-xl hover:bg-primary-dark transition-colors flex items-center justify-center group-hover:scale-[1.02]">
                  Register Now
                  <ArrowRight className="ml-2" size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Events */}
        <div className="text-center mt-12">
          <button className="btn-secondary inline-flex items-center">
            View All Events
            <ArrowRight className="ml-2" size={20} />
          </button>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gray-50 rounded-3xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Never Miss an Event!
              </h3>
              <p className="text-gray-600 mb-6">
                Subscribe to our newsletter and get notified about upcoming events, 
                tournaments, and exclusive offers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-primary-red focus:ring-2 focus:ring-primary-red/20"
                />
                <button className="btn-primary whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="w-48 h-48 bg-primary-red rounded-full flex items-center justify-center animate-pulse-glow">
                <Calendar size={80} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityEvents;


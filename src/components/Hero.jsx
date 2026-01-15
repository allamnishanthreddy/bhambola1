import React from 'react';
import { Download, Gamepad2, Smartphone, ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-red via-primary-dark to-red-900">
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Decorative circles */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center bg-accent-gold/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Gamepad2 className="text-accent-gold mr-2" size={20} />
              <span className="text-accent-gold font-medium">India's Favorite Community Game</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
              Play Together,
              <br />
              <span className="text-accent-gold">Win Together!</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 max-w-xl mx-auto lg:mx-0">
              "It's Simple & Fun! Connect with your family, friends & neighbours"
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button 
                onClick={() => scrollToSection('rules')}
                className="btn-primary flex items-center justify-center"
              >
                <Gamepad2 className="mr-2" size={20} />
                Join Game
                <ArrowRight className="ml-2" size={20} />
              </button>
              <button className="btn-secondary bg-white border-white text-primary-red hover:bg-white/90 flex items-center justify-center">
                <Smartphone className="mr-2" size={20} />
                Download App
              </button>
            </div>

            {/* Platform Icons */}
            <div className="flex items-center justify-center lg:justify-start space-x-6">
              <div className="flex items-center text-white/80">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mr-2">
                  <Smartphone size={20} />
                </div>
                <div className="text-left">
                  <p className="text-xs text-white/60">Download on</p>
                  <p className="font-semibold">Android & iOS</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start space-x-8 mt-8 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl font-bold text-white">10M+</p>
                <p className="text-white/60 text-sm">Downloads</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">5M+</p>
                <p className="text-white/60 text-sm">Active Players</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">4.8★</p>
                <p className="text-white/60 text-sm">App Rating</p>
              </div>
            </div>
          </div>

          {/* Right Content - App Preview */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Phone Mockup */}
              <div className="mx-auto w-80 h-[500px] bg-black rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden animate-float">
                <div className="h-full bg-gradient-to-br from-primary-red to-primary-dark p-4 flex flex-col items-center justify-center text-white">
                  <div className="w-24 h-24 bg-accent-gold rounded-full flex items-center justify-center mb-4 animate-pulse-glow">
                    <span className="text-6xl font-bold text-primary-red">B</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">BHAMBOLA</h3>
                  <p className="text-center text-white/80 px-4">Fun Community Games</p>
                  <div className="mt-8 flex space-x-2">
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-accent-gold text-primary-dark font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
                🎉 New Game!
              </div>
              <div className="absolute -bottom-4 -left-6 bg-white text-primary-red font-bold px-4 py-2 rounded-full shadow-lg">
                🏆 Weekly Tournament
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


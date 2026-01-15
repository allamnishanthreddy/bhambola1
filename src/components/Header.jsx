import React, { useState, useEffect } from 'react';
import { Menu, X, User, HelpCircle, Download } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Game Rules', href: '#rules' },
    { name: 'Community Events', href: '#events' },
    { name: 'Buy Merchandise', href: '#merchandise' },
    { name: 'Online Forums', href: '#forums' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-primary-red rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-2xl">B</span>
              </div>
              <span className={`text-2xl font-bold ${isScrolled ? 'text-primary-red' : 'text-white'} transition-colors`}>
                BHAMBOLA
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors ${
                  isScrolled ? 'text-gray-700 hover:text-primary-red' : 'text-white hover:text-primary-red'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button 
              className={`p-2 rounded-full transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="FAQs"
            >
              <HelpCircle size={24} />
            </button>
            <button 
              onClick={() => setShowAuthModal(true)}
              className={`p-2 rounded-full transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="User Account"
            >
              <User size={24} />
            </button>
            <button className="btn-primary text-sm py-2 px-4">
              Join Game
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-4">
            <button 
              onClick={() => setShowAuthModal(true)}
              className={`p-2 rounded-full transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              <User size={24} />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-full transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white shadow-lg rounded-lg mt-2 py-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-primary-red font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="px-4 py-3 border-t mt-2">
              <button className="btn-primary w-full text-center mb-2">
                Join Game
              </button>
              <button className="btn-secondary w-full text-center">
                <Download size={16} className="inline mr-2" />
                Download App
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-float">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Welcome to BHAMBOLA</h2>
              <button 
                onClick={() => setShowAuthModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <button className="w-full py-3 bg-primary-red text-white font-bold rounded-full hover:bg-primary-dark transition-colors">
                Sign Up
              </button>
              <button className="w-full py-3 border-2 border-gray-300 text-gray-700 font-bold rounded-full hover:border-primary-red hover:text-primary-red transition-colors">
                Login
              </button>
            </div>
            <p className="text-center text-gray-500 text-sm mt-4">
              By continuing, you agree to our Terms & Privacy Policy
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;


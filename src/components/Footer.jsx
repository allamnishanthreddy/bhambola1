import React from 'react';
import { Smartphone, Facebook, Twitter, Instagram, Youtube, Linkedin, Download } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    'Quick Links': [
      { name: 'Game Rules', href: '#rules' },
      { name: 'Community Events', href: '#events' },
      { name: 'Buy Merchandise', href: '#merchandise' },
      { name: 'Online Forums', href: '#forums' },
    ],
    'Support': [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '#' },
      { name: 'FAQs', href: '#' },
      { name: 'Report Issue', href: '#' },
    ],
    'Legal': [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Legal Policy', href: '#' },
      { name: 'User Agreement', href: '#' },
      { name: 'Terms & Conditions', href: '#' },
    ],
    'Company': [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Blog', href: '#' },
    ]
  };

  const socialLinks = [
    { icon: <Facebook size={20} />, name: 'Facebook', href: '#' },
    { icon: <Twitter size={20} />, name: 'Twitter', href: '#' },
    { icon: <Instagram size={20} />, name: 'Instagram', href: '#' },
    { icon: <Youtube size={20} />, name: 'YouTube', href: '#' },
    { icon: <Linkedin size={20} />, name: 'LinkedIn', href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-primary-red rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-2xl">B</span>
              </div>
              <span className="text-2xl font-bold">BHAMBOLA</span>
            </div>
            <p className="text-gray-400 mb-6">
              India's favorite community gaming app. Connect with family, friends, and neighbors through fun and engaging games!
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-red hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <div key={index}>
              <h3 className="text-lg font-bold mb-4 text-accent-gold">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors hover:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Download Section */}
        <div className="mt-12 pt-12 border-t border-gray-800">
          <div className="bg-gradient-to-r from-primary-red/20 to-accent-gold/10 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-2">Download BHAMBOLA App</h3>
                <p className="text-gray-400 mb-6">
                  Get the app and start playing with your community today!
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="flex items-center bg-gray-800 hover:bg-gray-700 rounded-xl px-6 py-3 transition-colors">
                    <div className="mr-4">
                      <Smartphone size={32} />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-400">Download on</p>
                      <p className="font-bold">Google Play</p>
                    </div>
                  </button>
                  <button className="flex items-center bg-gray-800 hover:bg-gray-700 rounded-xl px-6 py-3 transition-colors">
                    <div className="mr-4">
                      <Download size={32} />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-400">Download on</p>
                      <p className="font-bold">App Store</p>
                    </div>
                  </button>
                </div>
              </div>
              <div className="hidden md:flex justify-center">
                <div className="relative">
                  <div className="w-40 h-40 bg-primary-red rounded-full flex items-center justify-center animate-pulse-glow">
                    <span className="text-8xl font-bold">B</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 BHAMBOLA. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2 md:mt-0">
              An Enterprise of <span className="text-accent-gold font-semibold">Einstein Brains Group</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


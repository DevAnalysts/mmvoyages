
import React, { useState, useEffect } from 'react';
import { ICONS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'Forfaits Hajj', href: '#packages' },
    { name: 'Forfaits Omra', href: '#packages' },
    { name: 'Témoignages', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 shadow-xl py-2 backdrop-blur-md' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="flex items-center gap-3">
          <img 
            src="https://mmvoyages.com/images/logo.png" 
            alt="MM Voyages" 
            className={`h-12 w-auto transition-all duration-500 ${!isScrolled ? 'brightness-0 invert' : ''}`}
          />
          <div className="flex flex-col">
            <span className={`font-bold text-lg leading-tight transition-colors duration-500 ${isScrolled ? 'text-blue-900' : 'text-white'}`}>MM VOYAGES</span>
            <span className={`text-[10px] font-medium tracking-widest transition-colors duration-500 ${isScrolled ? 'text-teal-600' : 'text-teal-200'}`}>HAJJ & OMRA</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`text-sm font-semibold transition-all hover:text-teal-500 relative group ${isScrolled ? 'text-blue-900' : 'text-white'}`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="px-6 py-2.5 bg-teal-600 text-white rounded-full text-sm font-bold shadow-lg shadow-teal-600/20 hover:bg-teal-700 hover:shadow-teal-700/40 transition-all active:scale-95"
          >
            Réserver maintenant
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-blue-900' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <ICONS.X /> : <ICONS.Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-semibold text-blue-900 hover:text-teal-600 py-3 border-b border-gray-50 flex items-center justify-between"
              onClick={(e) => scrollToSection(e, link.href)}
            >
              {link.name}
              <span className="text-teal-500">→</span>
            </a>
          ))}
          <a
            href="#contact"
            className="mt-4 w-full text-center py-4 bg-teal-600 text-white rounded-xl font-bold shadow-lg"
            onClick={(e) => scrollToSection(e, '#contact')}
          >
            Réserver maintenant
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

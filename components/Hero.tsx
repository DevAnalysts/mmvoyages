
import React from 'react';
import { ICONS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[750px] flex items-center justify-center overflow-hidden scroll-mt-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2070&auto=format&fit=crop"
          alt="Sacred Journey"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/70 to-teal-900/60"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-300 text-xs md:text-sm font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-teal-400 animate-pulse"></span>
            HAJJ 2025 & OMRA 2025/2026 DISPONIBLE
          </div>
          
          <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-6">
            Une Expérience Spirituelle <span className="text-teal-400 italic">Inoubliable</span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl leading-relaxed">
            MM VOYAGES vous accompagne dans votre voyage sacré. Profitez d'une organisation rigoureuse et d'un confort optimal pour vos pèlerinages Hajj et Omra.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#packages" className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl transition-all shadow-xl shadow-teal-500/20 flex items-center justify-center gap-2 group">
              Explorer les Forfaits
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
            <a href="#contact" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2">
              <ICONS.Calendar />
              Demander un devis
            </a>
          </div>

          <div className="mt-16 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://i.pravatar.cc/150?u=${i + 10}`} 
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white shadow-lg" 
                  alt="Voyageur" 
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-yellow-400">
                <ICONS.Star />
                <ICONS.Star />
                <ICONS.Star />
                <ICONS.Star />
                <ICONS.Star />
                <span className="text-white ml-2 font-bold">4.8/5</span>
              </div>
              <p className="text-xs md:text-sm text-blue-100">+237 avis de pèlerins satisfaits</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </section>
  );
};

export default Hero;

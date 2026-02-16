
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://mmvoyages.com/images/logo.png" 
                alt="MM Voyages Logo" 
                className="h-10 w-auto object-contain brightness-0 invert" 
              />
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">MM VOYAGES</span>
                <span className="text-[10px] font-medium tracking-widest text-teal-400 uppercase">Hajj & Omra</span>
              </div>
            </div>
            <p className="text-blue-100/70 mb-8 leading-relaxed">
              Votre agence de confiance spécialisée dans l'organisation de pèlerinages Hajj et Omra au départ de la France. Une équipe expérimentée pour un voyage serein.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'LI', 'TK'].map(p => (
                <div key={p} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-500 transition-colors cursor-pointer text-xs font-bold">
                  {p}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Nos Forfaits</h4>
            <ul className="space-y-4 text-blue-100/70">
              <li><a href="#packages" className="hover:text-teal-400 transition-colors">Omra Ramadan</a></li>
              <li><a href="#packages" className="hover:text-teal-400 transition-colors">Hajj 2025</a></li>
              <li><a href="#packages" className="hover:text-teal-400 transition-colors">Omra Février 2026</a></li>
              <li><a href="#packages" className="hover:text-teal-400 transition-colors">Omra Octobre</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Informations</h4>
            <ul className="space-y-4 text-blue-100/70">
              <li><a href="#home" className="hover:text-teal-400 transition-colors">À propos de nous</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Guide du Pèlerin</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Blog Voyages</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">MM VOYAGES DRANCY</h4>
            <div className="space-y-4 text-blue-100/70">
              <p>18 Av. Marceau, 93700 Drancy</p>
              <p>Tel: +33 1 41 50 25 18</p>
              <p>Email: contact@mmvoyages-hajj.com</p>
              <div className="pt-4">
                <p className="text-teal-400 font-bold text-sm">Ouvert: 10:00 - 18:00</p>
                <p className="text-xs">Lundi au Samedi</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-100/40">
          <p>© 2025 MM VOYAGES HAJJ & OMRA. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-teal-400">Mentions Légales</a>
            <a href="#" className="hover:text-teal-400">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

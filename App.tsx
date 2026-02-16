
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PackageCard from './components/PackageCard';
import SearchFilter from './components/SearchFilter';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { PACKAGES, ICONS } from './constants';
import { CategoryFilter } from './types';

const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');

  const filteredPackages = useMemo(() => {
    if (activeFilter === 'All') return PACKAGES;
    return PACKAGES.filter(p => 
      p.category === activeFilter || 
      p.title.toLowerCase().includes(activeFilter.toLowerCase()) || 
      p.startDate.toLowerCase().includes(activeFilter.toLowerCase())
    );
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main>
        {/* HERO SECTION */}
        <Hero />

        {/* FEATURED PACKAGES */}
        <section id="packages" className="py-24 bg-gray-50 scroll-mt-20">
          <div className="container mx-auto px-4 md:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-teal-600 font-bold tracking-widest text-sm uppercase mb-3">Nos Offres</h2>
              <h3 className="text-3xl md:text-5xl font-extrabold text-blue-950 mb-6 leading-tight">
                Forfaits <span className="gradient-text">Hajj & Omra</span> 2025/2026
              </h3>
              <p className="text-gray-600 text-lg">
                Des offres transparentes et de haute qualité, adaptées à vos besoins et à votre budget.
              </p>
            </div>

            <SearchFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {filteredPackages.length > 0 ? (
                filteredPackages.map(pkg => (
                  <PackageCard key={pkg.id} pkg={pkg} />
                ))
              ) : (
                <div className="col-span-full text-center py-20 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-200">
                  <div className="text-gray-400 font-medium mb-4">Aucun forfait ne correspond à votre recherche.</div>
                  <button 
                    onClick={() => setActiveFilter('All')}
                    className="text-teal-600 font-bold hover:underline"
                  >
                    Voir tous les forfaits
                  </button>
                </div>
              )}
            </div>

            <div className="text-center">
              <button className="text-blue-900 font-bold flex items-center gap-2 mx-auto group hover:text-teal-600 transition-colors">
                Besoin d'un forfait personnalisé ? Contactez-nous
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US / FEATURES */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-100 rounded-full blur-3xl z-0"></div>
                <div className="relative z-10 grid grid-cols-2 gap-4">
                  <div className="space-y-4 pt-12">
                    <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070&auto=format&fit=crop" className="rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover" alt="Holy Mosque" />
                    <img src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2070&auto=format&fit=crop" className="rounded-3xl shadow-2xl w-full aspect-square object-cover" alt="Prayer" />
                  </div>
                  <div className="space-y-4">
                    <img src="https://images.unsplash.com/photo-1564769662533-4f00a87b4056?q=80&w=2088&auto=format&fit=crop" className="rounded-3xl shadow-2xl w-full aspect-square object-cover" alt="Medina" />
                    <img src="https://images.unsplash.com/photo-1551041777-ed07f99b61d4?q=80&w=2070&auto=format&fit=crop" className="rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover" alt="Desert" />
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-blue-600 font-bold tracking-widest text-sm uppercase mb-3">Notre Expertise</h2>
                <h3 className="text-3xl md:text-5xl font-extrabold text-blue-950 mb-8 leading-tight">
                  Un accompagnement <span className="text-teal-600">spirituel</span> et logistique complet
                </h3>
                
                <div className="space-y-8">
                  <div className="flex gap-5 group">
                    <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <ICONS.Check />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-blue-900 mb-2">Agrément Officiel</h4>
                      <p className="text-gray-600">Agence certifiée pour le Hajj et l'Omra, garantissant un service conforme aux normes internationales.</p>
                    </div>
                  </div>

                  <div className="flex gap-5 group">
                    <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                      <ICONS.Plane />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-blue-900 mb-2">Logistique Premium</h4>
                      <p className="text-gray-600">Vols directs, hôtels étoilés face au Haram et assistance 24/7 sur place pour votre confort.</p>
                    </div>
                  </div>

                  <div className="flex gap-5 group">
                    <div className="w-14 h-14 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-yellow-500 group-hover:text-white transition-colors duration-300">
                      <ICONS.Star />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-blue-900 mb-2">Encadrement Religieux</h4>
                      <p className="text-gray-600">Guides et imams expérimentés pour vous conseiller et vous accompagner dans chaque rite.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex flex-wrap gap-8 p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="text-center">
                    <div className="text-3xl font-extrabold text-blue-900">10+</div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Ans d'expérience</div>
                  </div>
                  <div className="w-px h-12 bg-gray-200 hidden sm:block"></div>
                  <div className="text-center">
                    <div className="text-3xl font-extrabold text-blue-900">5k+</div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Pèlerins servis</div>
                  </div>
                  <div className="w-px h-12 bg-gray-200 hidden sm:block"></div>
                  <div className="text-center">
                    <div className="text-3xl font-extrabold text-blue-900">99%</div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <Testimonials />

        {/* CONTACT & BOOKING */}
        <ContactForm />
      </main>

      <Footer />

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/33141502518" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 hover:scale-110 hover:-rotate-12 transition-all z-40 active:scale-95"
        aria-label="Contact WhatsApp"
      >
        <ICONS.MessageCircle />
      </a>
    </div>
  );
};

export default App;

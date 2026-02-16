
import React, { useState } from 'react';
import { ICONS } from '../constants';

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden scroll-mt-24">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-teal-50 rounded-full blur-3xl opacity-50 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-blue-600 font-bold tracking-widest text-sm uppercase mb-3 text-left">Contact & Réservation</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-blue-950 mb-8 leading-tight">
              Préparez votre voyage de foi avec nous
            </h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                  <ICONS.MapPin />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-1">Notre Agence</h4>
                  <p className="text-gray-600">18 Av. Marceau, 93700 Drancy, France</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center shrink-0">
                  <ICONS.Phone />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-1">Téléphone</h4>
                  <p className="text-gray-600">+33 1 41 50 25 18</p>
                  <p className="text-xs text-teal-600 font-bold mt-1 uppercase tracking-tighter">Ouvert du Lundi au Samedi dès 10h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
                  <ICONS.MessageCircle />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-1">WhatsApp</h4>
                  <p className="text-gray-600">Discutez avec un conseiller en direct</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl h-[300px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2621.579482813083!2d2.4431713!3d48.9234842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66ca0b2792e3d%3A0xe78190772e090a2a!2s18%20Av.%20Marceau%2C%2093700%20Drancy!5e0!3m2!1sen!2sfr!4v1709400000000!5m2!1sen!2sfr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-gray-100">
            {status === 'success' ? (
              <div className="text-center py-20 animate-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ICONS.Check />
                </div>
                <h4 className="text-2xl font-bold text-blue-950 mb-2">Message Envoyé !</h4>
                <p className="text-gray-600">Nous vous recontacterons dans les plus brefs délais.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-teal-600 font-bold hover:underline"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-blue-900 mb-2">Nom Complet</label>
                    <input type="text" required placeholder="Votre nom" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-blue-900 mb-2">E-mail</label>
                    <input type="email" required placeholder="votre@email.com" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 outline-none transition-all" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-blue-900 mb-2">Téléphone</label>
                    <input type="tel" placeholder="06 12 34 56 78" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-blue-900 mb-2">Type de Voyage</label>
                    <select className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-teal-500 outline-none transition-all">
                      <option>Omra Ramadan 2026</option>
                      <option>Hajj 2025</option>
                      <option>Omra Février 2026</option>
                      <option>Autres</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-blue-900 mb-2">Message / Demande Spéciale</label>
                  <textarea rows={4} placeholder="Comment pouvons-nous vous aider ?" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 outline-none transition-all"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className={`w-full py-5 rounded-2xl font-bold text-white shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 ${status === 'submitting' ? 'bg-gray-400' : 'bg-teal-600 hover:bg-teal-700 shadow-teal-600/20'}`}
                >
                  {status === 'submitting' ? 'Envoi en cours...' : 'Envoyer la Demande'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

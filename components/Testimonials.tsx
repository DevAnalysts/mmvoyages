
import React from 'react';
import { REVIEWS, ICONS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-blue-50/50 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest text-sm uppercase mb-3">Témoignages</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-6">
            Ce que disent nos pèlerins
          </h3>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map(i => <ICONS.Star key={i} />)}
          </div>
          <p className="text-gray-600">
            Note moyenne de 4.8/5 basée sur 237 avis Google
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/40 border border-white">
              <div className="flex items-center gap-1 text-yellow-400 mb-4">
                {[...Array(review.rating)].map((_, i) => <ICONS.Star key={i} />)}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <span className="font-bold text-blue-950">{review.author}</span>
                <span className="text-xs text-gray-400 font-medium">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

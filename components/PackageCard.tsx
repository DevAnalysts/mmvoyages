
import React from 'react';
import { TravelPackage } from '../types';
import { ICONS } from '../constants';

interface Props {
  pkg: TravelPackage;
}

const PackageCard: React.FC<Props> = ({ pkg }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100 group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-4 left-4">
          <span className={`px-4 py-1 rounded-full text-xs font-bold text-white shadow-lg ${pkg.category === 'Hajj' ? 'bg-blue-600' : 'bg-teal-500'}`}>
            {pkg.category.toUpperCase()}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur px-4 py-2 rounded-2xl shadow-lg">
          <span className="text-blue-900 font-bold text-xl">{pkg.price}</span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-teal-600 font-medium text-sm">
            <ICONS.Calendar />
            {pkg.startDate}
          </div>
          <div className="flex items-center gap-1 text-blue-900 font-medium text-sm">
            <ICONS.Clock />
            {pkg.duration}
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-blue-950 mb-3 group-hover:text-teal-600 transition-colors">
          {pkg.title}
        </h3>
        
        <p className="text-gray-500 text-sm mb-6 line-clamp-2">
          {pkg.description}
        </p>
        
        <div className="space-y-2 mb-6">
          {pkg.features.slice(0, 3).map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
              <ICONS.Check />
              {f}
            </div>
          ))}
        </div>

        <button className="w-full py-3.5 bg-gray-50 hover:bg-teal-600 hover:text-white text-blue-900 font-bold rounded-xl transition-all flex items-center justify-center gap-2 border border-gray-100">
          Détails du Forfait
        </button>
      </div>
    </div>
  );
};

export default PackageCard;

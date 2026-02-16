
import React from 'react';
import { CategoryFilter } from '../types';

interface Props {
  activeFilter: CategoryFilter;
  onFilterChange: (filter: CategoryFilter) => void;
}

const SearchFilter: React.FC<Props> = ({ activeFilter, onFilterChange }) => {
  const filters: CategoryFilter[] = ['All', 'Hajj', 'Omra', 'Ramadan', '2025'];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onFilterChange(f)}
          className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
            activeFilter === f
              ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/20'
              : 'bg-white text-blue-900 border border-gray-200 hover:border-teal-400 hover:text-teal-600'
          }`}
        >
          {f === 'All' ? 'Tous les Forfaits' : f}
        </button>
      ))}
    </div>
  );
};

export default SearchFilter;


export interface TravelPackage {
  id: string;
  title: string;
  category: 'Hajj' | 'Omra' | 'Custom';
  price: string;
  duration: string;
  startDate: string;
  description: string;
  image: string;
  features: string[];
  departure: string;
  rating: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export type CategoryFilter = 'All' | 'Hajj' | 'Omra' | 'Ramadan' | '2025' | '2026';

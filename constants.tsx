
import React from 'react';
import { TravelPackage, Review } from './types';

export const PACKAGES: TravelPackage[] = [
  {
    id: '1',
    title: 'Omra Ramadan 2026 - Spiritual Serenity',
    category: 'Omra',
    price: '2,990€',
    duration: '15 Days',
    startDate: 'March 2026',
    description: 'Experience the blessed month of Ramadan in the holy cities of Makkah and Madinah.',
    image: 'https://picsum.photos/id/1015/800/600',
    features: ['5* Hotel near Haram', 'Iftar & Suhoor Included', 'Religious Guidance', 'Visas & Insurance'],
    departure: 'Paris CDG',
    rating: 4.9
  },
  {
    id: '2',
    title: 'Hajj 2025 - Gold Luxury Package',
    category: 'Hajj',
    price: '9,500€',
    duration: '21 Days',
    startDate: 'June 2025',
    description: 'A once-in-a-lifetime journey organized with meticulous care and religious expertise.',
    image: 'https://picsum.photos/id/1018/800/600',
    features: ['Premium Tents in Mina', 'Private Transfers', 'Buffet Meals', 'Scholarly Accompanying'],
    departure: 'Paris CDG',
    rating: 5.0
  },
  {
    id: '3',
    title: 'Omra Février 2026 - School Holidays',
    category: 'Omra',
    price: '1,850€',
    duration: '10 Days',
    startDate: 'February 2026',
    description: 'Perfect for families during winter break. Quiet and reflective atmosphere.',
    image: 'https://picsum.photos/id/1019/800/600',
    features: ['Flights included', '4* Madinah Hotel', '4* Makkah Hotel', 'Guided Ziyarat'],
    departure: 'Paris / Lyon',
    rating: 4.8
  },
  {
    id: '4',
    title: 'Omra Octobre - Spiritual Refresh',
    category: 'Omra',
    price: '1,750€',
    duration: '12 Days',
    startDate: 'October 2025',
    description: 'Avoid the crowds and focus on your ibadah with our special autumn package.',
    image: 'https://picsum.photos/id/1020/800/600',
    features: ['Visa processing', 'Luxury bus transfers', 'Proximity to Haram', '24/7 Support'],
    departure: 'Paris CDG',
    rating: 4.7
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Mohamed A.',
    rating: 5,
    comment: 'Une expérience inoubliable avec MM Voyages. L\'organisation était parfaite du début à la fin.',
    date: 'Jan 2025'
  },
  {
    id: 'r2',
    author: 'Fatima Z.',
    rating: 5,
    comment: 'Highly recommended! The hotels were very close to the Haram, making prayer so much easier.',
    date: 'Feb 2025'
  },
  {
    id: 'r3',
    author: 'Yassine K.',
    rating: 4,
    comment: 'L\'équipe est très réactive et à l\'écoute. Omra sereine garantie.',
    date: 'Dec 2024'
  }
];

export const ICONS = {
  Plane: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z"/></svg>
  ),
  Calendar: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  ),
  // Fixed: Allow any props on Star icon to support React keys in list rendering
  Star: ({ filled = true, ...props }: { filled?: boolean; [key: string]: any }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={filled ? "text-yellow-400" : "text-gray-300"} {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  Clock: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  MapPin: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Phone: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
  ),
  MessageCircle: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
  ),
  Menu: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
  ),
  X: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  ),
  Check: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-teal-600" {...props}><polyline points="20 6 9 17 4 12"/></svg>
  )
};

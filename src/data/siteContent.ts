import type { LeadershipMember } from '../types';

export const LEADERSHIP_DATA: LeadershipMember[] = [
  {
    name: 'Samuel Olusegun Solarin',
    role: 'Founder & CEO',
    bio: 'Samuel leads BiGSAM and keeps every office focused on safe shipping, clear service and reliable delivery.',
    avatarSeed: 'samuel',
    strengths: ['Global shipping', 'Customer care', 'UK and Africa routes'],
  },
  {
    name: 'Oladotun Dickson',
    role: 'General Manager',
    bio: 'Oladotun manages the Manchester office and helps the team sort, prepare and send goods without delay.',
    avatarSeed: 'oladotun',
    strengths: ['Global trade', 'Route planning', 'Flight schedules'],
  },
  {
    name: 'Kikelomo Kofoworola Solarin',
    role: 'Director of HR & Client Relations',
    bio: 'Kikelomo supports our staff and customers across the UK, Nigeria and China.',
    avatarSeed: 'kikelomo',
    strengths: ['Customer support', 'Staff training', 'Client relations'],
  },
];

export const INSIGHTS_DATA = [
  {
    title: 'Greener Flying for Our Cargo',
    description: 'We plan flights carefully and choose better routes to reduce waste when shipping between Manchester and Lagos.',
    readTime: '4 min read',
    category: 'AIR SHIPPING',
    date: 'May 12, 2026',
  },
  {
    title: 'Tracking Sea Weather for Safer Shipping',
    description: 'We watch sea and weather updates so our team can plan safer cargo journeys.',
    readTime: '6 min read',
    category: 'SEA SHIPPING',
    date: 'Apr 28, 2026',
  },
  {
    title: 'Faster Shipping Between the UK, Nigeria and China',
    description: 'Our offices work together to prepare papers, clear customs and reduce delays.',
    readTime: '8 min read',
    category: 'SHIPPING HELP',
    date: 'Apr 15, 2026',
  },
] as const;

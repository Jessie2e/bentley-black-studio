/**
 * ============================================================================
 * 1. CONFIGURATION & VERIFIED STUDIO DATA
 * ============================================================================
 */

export const SITE_CONFIG = {
  name: 'The Bentley Black Studio',
  shortName: 'BENTLEY BLACK',
  tagline: 'The Art of Becoming',
  city: 'Memphis, Tennessee',
  region: 'TN',
  address: '6945 Amberly Road, Memphis, TN',
  domain: 'https://bentley-black-studio.vercel.app',
  email: 'bentleyblackstudio@gmail.com',
  hours: [
    { days: 'Monday', time: 'Closed', closed: true },
    { days: 'Tuesday – Friday', time: '1:00 PM – 6:00 PM', closed: false },
    { days: 'Saturday', time: '10:00 AM – 2:00 PM', closed: false },
    { days: 'Sunday', time: 'Closed', closed: true },
  ],
};


export const PACKAGES = [
  { name: 'Vocal 2-Pack', price: '$150', details: 'Two hours total', description: 'Improve vocal technique, musicality, and performance ability.' },
  { name: 'Dance 2-Pack', price: '$170', details: 'Two hours total · private training sessions', description: 'Improve dance technique, musicality, choreography, and performance ability.' },
] as const;

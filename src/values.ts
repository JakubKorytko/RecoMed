import refs from '@src/refs';

const values = {
  appName: 'RecoMed',
  version: '1.0.0',
  copyrightYear: 2024,
  languages: {
    [refs.language.en]: 'English',
    [refs.language.pl]: 'Polski',
  },
  email: {
    legal: 'legal@email.com',
    support: 'support@email.com',
  },
  address: {
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'United States',
    street: '123 Medical Center Drive',
  },
  links: {
    twitter: 'https://twitter.com/',
    linkedin: 'https://linkedin.com/',
    website: 'https://google.com',
  },
  emergency: {
    phone: '911',
  },
  apiUrl: process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:8000/api',
} as const;

export default values;

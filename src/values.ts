const values = {
  appName: 'RecoMed',
  version: '1.0.0',
  copyrightYear: 2024,
  languages: {
    en: 'English',
    pl: 'Polski',
  },
  email: {
    legal: 'legal@email.com',
    support: 'support@recomed.com',
  },
  address: {
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'United States',
    street: '123 Medical Center Drive',
  },
} as const;

export default values;

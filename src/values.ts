import { Platform } from 'react-native';
import refs from '@src/refs';

const defaultApiUrl = Platform.select({
  android: 'http://10.0.2.2:8000/api',
  ios: 'http://127.0.0.1:8000/api',
  default: 'http://127.0.0.1:8000/api',
});

const managerRoles = ['physician', 'specialist', 'resident', 'admin'] as const;

const values = {
  appName: 'RecoMed',
  version: '0.1.0',
  copyrightYear: 2026,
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
  apiUrl: process.env.EXPO_PUBLIC_API_BASE_URL || defaultApiUrl,
  beta: {
    expandedChats: process.env.EXPO_PUBLIC_BETA_EXPANDED_CHATS,
    extendedProfile: process.env.EXPO_PUBLIC_BETA_EXTENDED_PROFILE,
    marketing: process.env.EXPO_PUBLIC_BETA_MARKETING,
    drugCategories: process.env.EXPO_PUBLIC_BETA_DRUG_CATEGORIES,
    boldStatements: process.env.EXPO_PUBLIC_BETA_BOLD_STATEMENTS,
  },
  env: process.env.ENV || 'development',
  teamMembers: [{ name: 'Jakub Korytko', role: 'Application developer' }],
  managerRoles: new Set(managerRoles),
  roles: [...managerRoles, 'moderator', 'support_staff'],
  themes: ['light', 'dark', 'system'],
  banDuration: ['1w', '2w', '1m', '3m', 'permanent'],
  reviewStates: [
    'in_review',
    'awaiting_clarification',
    'escalated',
    'reopened',
  ],
} as const;

export default values;

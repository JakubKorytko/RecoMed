import refs from '@src/refs';
import resolveApiUrl from '@src/utils/resolveApiUrl';
import type { ImageSourcePropType } from 'react-native';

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
  apiUrl: resolveApiUrl(),
  beta: {
    expandedChats: process.env.EXPO_PUBLIC_BETA_EXPANDED_CHATS,
    extendedProfile: process.env.EXPO_PUBLIC_BETA_EXTENDED_PROFILE,
    marketing: process.env.EXPO_PUBLIC_BETA_MARKETING,
    drugCategories: process.env.EXPO_PUBLIC_BETA_DRUG_CATEGORIES,
    boldStatements: process.env.EXPO_PUBLIC_BETA_BOLD_STATEMENTS,
  },
  env: process.env.EXPO_PUBLIC_ENV || process.env.ENV || 'development',
  teamMembers: [
    { name: 'Jakub Korytko', role: 'Application developer', avatar: null },
    {
      name: 'Larry',
      role: 'Chief Napping Officer',
      avatar: require('../assets/images/team/larry.png') as ImageSourcePropType,
    },
    {
      name: 'Barry',
      role: 'Head of Purrchasing',
      avatar: require('../assets/images/team/barry.png') as ImageSourcePropType,
    },
    {
      name: 'Garry',
      role: 'VP of Midnight Zoomies',
      avatar: require('../assets/images/team/garry.png') as ImageSourcePropType,
    },
  ],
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

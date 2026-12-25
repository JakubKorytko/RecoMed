import refs from '@src/refs';
import resolveApiUrl from '@src/utils/resolveApiUrl';
import type { ImageSourcePropType } from 'react-native';

const managerRoles = ['physician', 'specialist', 'resident', 'admin'] as const;

const values = {
  appName: 'RecoMed',
  version: '0.1.0',
  copyrightYear: 2026,
  copyrightSign: '\u00a9',
  languages: {
    [refs.language.en]: 'English',
    [refs.language.pl]: 'Polski',
  },
  email: {
    legal: 'recomed@korytko.me',
    support: 'recomed@korytko.me',
  },
  address: {
    city: 'San Francisco',
    state: 'CA',
    zip: '94102',
    country: 'United States',
    street: '123 Medical Center Drive',
  },
  links: {
    github: 'https://github.com/JakubKorytko',
    linkedin: 'https://www.linkedin.com/in/jakub-korytko/',
    website: 'https://google.com',
  },
  emergency: {
    phone: '911',
  },
  apiUrl: resolveApiUrl(),
  repositoryUrl: 'https://github.com/JakubKorytko/RecoMed',
  env: process.env.EXPO_PUBLIC_ENV || process.env.ENV || 'development',
  teamMembers: [
    { name: 'Jakub Korytko', role: 'Application developer', avatar: null },
    {
      name: 'Larry',
      role: 'Chief Napping Officer',
      avatar: require('@assets/images/team/larry.png') as ImageSourcePropType,
    },
    {
      name: 'Barry',
      role: 'Head of Purrchasing',
      avatar: require('@assets/images/team/barry.png') as ImageSourcePropType,
    },
    {
      name: 'Garry',
      role: 'VP of Midnight Zoomies',
      avatar: require('@assets/images/team/garry.png') as ImageSourcePropType,
    },
  ],
  managerRoles: new Set(managerRoles),
  roles: [...managerRoles, 'moderator', 'support_staff'],
  themes: ['light', 'dark', 'system'],
  /** The API refuses shorter moderation reasons. */
  minReasonLength: 3,
  banDuration: ['1w', '2w', '1m', '3m', 'permanent'],
  /** Mirrors the server rule for license numbers. */
  licensePattern: /^[A-Za-z0-9][A-Za-z0-9 ./-]{2,}$/,
  /** Our demo server renames the download with ?download=. Leave other links as they are. */
  demoUploadPath: /\/(media\/[0-9a-f]{32}|images)\//,
  reviewStates: [
    'in_review',
    'awaiting_clarification',
    'escalated',
    'reopened',
  ],
} as const;

export default values;

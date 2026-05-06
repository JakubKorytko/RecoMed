import { merge } from '@src/content/helpers';
import values from '@src/values';

const about = {
  title: `About ${values.appName}`,
  hero: {
    subtitle: 'Clinician Collaboration Platform',
    version: `Version ${values.version}`,
  },
  mission: {
    title: 'Our Mission',
    text: merge(
      'To empower healthcare professionals with AI-driven insights and collaborative tools,',
      'enabling better clinical decisions and improved patient outcomes worldwide.',
    ),
  },
  features: {
    title: 'What We Offer',
    physicianCommunity: {
      title: 'Physician Community',
      description: 'Connect with verified healthcare professionals worldwide',
    },
    caseSharing: {
      title: 'Case Sharing',
      description: 'Share and discuss complex medical cases securely',
    },
    expertDiscussions: {
      title: 'Expert Discussions',
      description: 'Engage in evidence-based medical discussions',
    },
    drugInformation: {
      title: 'Drug Information',
      description: 'Access comprehensive drug data and interactions',
    },
    aiPoweredInsights: {
      title: 'AI-Powered Insights',
      description: 'Get intelligent recommendations using advanced AI',
    },
    hipaaCompliant: {
      // TODO: Verify
      title: 'HIPAA Compliant',
      // TODO: Verify
      description: 'Enterprise-grade security for patient data protection',
    },
  },
  stats: {
    physicians: 'Physicians',
    casesShared: 'Cases Shared',
    countries: 'Countries',
  },
  team: {
    title: 'Leadership Team',
  },
  social: {
    title: 'Connect With Us',
    twitter: 'Twitter',
    linkedin: 'LinkedIn',
    website: 'Website',
  },
  legal: {
    termsOfService: 'Terms of Service',
    privacyPolicy: 'Privacy Policy',
    openSourceLicenses: 'Open Source Licenses',
  },
  footer: {
    madeWith: 'Made with ❤️ for healthcare professionals',
    copyright: `© ${values.copyrightYear} ${values.appName} All rights reserved.`,
  },
} as const;

export default about;

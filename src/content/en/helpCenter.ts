import values from '@src/values';
import { merge, squash } from '@src/content/helpers';

const { _ } = squash;

const helpCenter = {
  title: 'Help Center',
  searchPlaceholder: 'Search for help...',
  getHelp: 'Get Help',
  faq: 'Frequently Asked Questions',
  noResults: (query: string) => `No results found for "${query}"`,
  quickActions: {
    contactSupport: 'Contact Support',
    contactSupportSubtitle: 'Chat with our support team',
    reportBug: 'Report a Bug',
    reportBugSubtitle: `Help us improve ${values.appName}`,
    featureRequest: 'Feature Request',
    featureRequestSubtitle: 'Suggest new features',
    communityGuidelines: 'Community Guidelines',
    communityGuidelinesSubtitle: `Rules for using ${values.appName}`,
  },
  resources: {
    videoTutorials: 'Video Tutorials',
    videoTutorialsSubtitle: `Learn how to use ${values.appName}`,
    blog: 'Blog',
    blogSubtitle: 'Tips and best practices',
    privacyPolicy: 'Privacy Policy',
    privacyPolicySubtitle: 'How we protect your data',
    termsOfService: 'Terms of Service',
    termsOfServiceSubtitle: 'Usage guidelines',
  },
  emergency: {
    title: 'Medical Emergency?',
    message: merge(
      `${values.appName} is not for emergencies.`,
      'If you or a patient needs immediate medical attention,',
      'please call emergency services or go to the nearest hospital.',
    ),
    call911: 'Call 911',
  },
  contactSupport: {
    title: 'Contact Support',
    message: 'How would you like to reach us?',
    email: 'Email',
    liveChat: 'Live Chat',
    liveChatMessage: 'Connecting you with a support agent...',
    cancel: 'Cancel',
  },
  reportBug: {
    title: 'Report a Bug',
    message: 'Please describe the issue you encountered:',
    report: 'Report',
    thankYou: 'Thank You',
    // TODO: Verify
    thankYouMessage:
      'Your bug report has been submitted. Our team will investigate.',
  },
  featureRequest: {
    title: 'Feature Request',
    message: 'We love hearing your ideas! Submit a feature request:',
    submit: 'Submit',
    thankYou: 'Thank You',
    // TODO: Verify
    thankYouMessage:
      'Your feature request has been submitted. We review all suggestions.',
  },
  communityGuidelines: {
    title: 'Community Guidelines',
    message: squash(
      '1. Be respectful and professional',
      _,
      '2. Protect patient privacy always',
      _,
      '3. Share evidence-based information',
      '4. Report inappropriate content',
      _,
      '5. No spam or self-promotion',
      _,
      '6. Verify before sharing',
      _,
      '7. Acknowledge limitations',
      _,
      '8. Support fellow physicians',
    ),
    gotIt: 'Got It',
  },
} as const;

export default helpCenter;

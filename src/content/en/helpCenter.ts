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
    title: 'Resources',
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
    cancel: 'Cancel',
  },
  reportBug: {
    title: 'Report a Bug',
    report: 'Report',
  },
  featureRequest: {
    title: 'Feature Request',
    submit: 'Submit',
  },
  mailDrafts: {
    supportSubject: (name: string) => `[Support] (${name})`,
    bugSubject: (name: string) => `[Bug report] (${name})`,
    featureSubject: (name: string) => `[Feature request] (${name})`,
    supportBody: ({
      appName,
      appVersion,
      platform,
      environment,
      userName,
      userId = '?',
    }: {
      appName: string;
      appVersion: string;
      platform: string;
      environment: string;
      userName: string;
      userId: number | string | undefined;
    }) =>
      squash(
        'Hello support team,',
        _,
        'I need help with:',
        _,
        'Details:',
        _,
        `User: ${userName} (#${userId})`,
        `App: ${appName}`,
        `Version: ${appVersion}`,
        `Platform: ${platform}`,
        `Environment: ${environment}`,
        _,
        'What I already tried:',
        _,
        'Expected result:',
        _,
        'Thanks,',
        userName,
      ),
    bugBody: ({
      appName,
      appVersion,
      platform,
      environment,
      userName,
      userId = '?',
    }: {
      appName: string;
      appVersion: string;
      platform: string;
      environment: string;
      userName: string;
      userId: number | string | undefined;
    }) =>
      squash(
        'Hello support team,',
        _,
        'Using the app, I encountered the following issue:',
        _,
        'Summary:',
        _,
        `User: ${userName} (#${userId})`,
        `App: ${appName}`,
        `Version: ${appVersion}`,
        `Platform: ${platform}`,
        `Environment: ${environment}`,
        _,
        'Steps to reproduce:',
        '1.',
        '2.',
        '3.',
        _,
        'Expected result:',
        _,
        'Actual result:',
        _,
        'Screenshots / recordings / notes:',
        _,
        'Thanks,',
        userName,
      ),
    featureBody: ({
      appName,
      appVersion,
      platform,
      environment,
      userName,
      userId = '?',
    }: {
      appName: string;
      appVersion: string;
      platform: string;
      environment: string;
      userName: string;
      userId: number | string | undefined;
    }) =>
      squash(
        'Hello support team,',
        _,
        'I would like to request the following feature:',
        _,
        `User: ${userName} (#${userId})`,
        `App: ${appName}`,
        `Version: ${appVersion}`,
        `Platform: ${platform}`,
        `Environment: ${environment}`,
        _,
        'Problem / motivation:',
        _,
        'Proposed solution:',
        _,
        'Who would benefit:',
        _,
        'Anything else we should know:',
        _,
        'Thanks,',
        userName,
      ),
  },
  communityGuidelines: {
    title: 'Community Guidelines',
    rules: {
      one: 'Be respectful and professional',
      two: 'Protect patient privacy always',
      three: 'Share evidence-based information',
      four: 'Report inappropriate content',
      five: 'No spam or self-promotion',
      six: 'Verify before sharing',
      seven: 'Acknowledge limitations',
      eight: 'Support fellow physicians',
    },
  },
} as const;

export default helpCenter;

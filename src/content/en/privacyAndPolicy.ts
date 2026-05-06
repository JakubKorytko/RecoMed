import { squash, merge } from '@src/content/helpers';
import values from '@src/values';

const lastUpdated = 'January 10, 2026' as const;

const { _ } = squash;

const privacyAndPolicy = {
  title: 'Privacy Policy',
  lastUpdated: `Last updated: ${lastUpdated}`,
  introduction: merge(
    `${values.appName} ("we," "our," or "us") is committed to protecting your privacy.`,
    'This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our medical collaboration platform.',
  ),
  sectionTitles: {
    informationWeCollect: 'Information We Collect',
    howWeUseYourInformation: 'How We Use Your Information',
    informationSharing: 'Information Sharing',
    dataSecurity: 'Data Security',
    yourRights: 'Your Rights',
    dataRetention: 'Data Retention',
    updatesToThisPolicy: 'Updates to This Policy',
  },
  informationWeCollect: squash(
    'We collect information you provide directly:',
    _,
    '• Account information (name, email, credentials)',
    '• Professional details (hospital, specialization, experience)',
    '• Content you create (cases, discussions, comments)',
    '• Messages with other physicians',
    '• Profile photos and preferences',
    _,
    'We automatically collect:',
    // TODO: Verify
    '• Device information and identifiers',
    // TODO: Verify
    '• Log data and usage statistics',
    // TODO: Verify
    '• Location data (with your permission)',
  ),
  howWeUseYourInformation: squash(
    'We use your information to:',
    _,
    '• Provide and maintain our services',
    '• Facilitate collaboration between physicians',
    // TODO: Verify
    '• Verify professional credentials',
    // TODO: Verify
    '• Send notifications about activity',
    '• Improve our platform and features',
    '• Ensure platform security and prevent fraud',
    '• Comply with legal obligations',
    // TODO: Verify
    '• Communicate important updates',
  ),
  informationSharing: squash(
    'We may share information with:',
    _,
    // TODO: Verify
    '• Other verified physicians (based on your privacy settings)',
    // TODO: Verify
    '• Service providers who assist our operations',
    // TODO: Verify
    '• Legal authorities when required by law',
    // TODO: Verify
    '• Research institutions (anonymized data only)',
    _,
    'We NEVER:',
    // TODO: Verify
    '• Sell your personal information',
    // TODO: Verify
    '• Share patient data with third parties',
    // TODO: Verify
    '• Use your data for advertising',
  ),
  dataSecurity: squash(
    'We implement robust security measures:',
    _,
    // TODO: Verify
    '• End-to-end encryption for messages',
    // TODO: Verify
    '• AES-256 encryption for data at rest',
    // TODO: Verify
    '• HIPAA-compliant infrastructure',
    // TODO: Verify
    '• Regular security audits and penetration testing',
    // TODO: Verify
    '• Multi-factor authentication support',
    '• Automatic session timeouts',
    // TODO: Verify
    '• Secure data centers with 24/7 monitoring',
  ),
  yourRights: squash(
    'You have the right to:',
    _,
    '• Access your personal data',
    '• Correct inaccurate information',
    '• Delete your account and data',
    '• Export your data in portable format',
    '• Opt-out of non-essential communications',
    '• Restrict processing of your data',
    '• Object to automated decision-making',
    _,
    'To exercise these rights, visit Settings > Privacy & Security or contact our support team.',
  ),
  dataRetention: squash(
    'We retain your data for:',
    _,
    '• Active accounts: As long as your account exists',
    // TODO: Verify
    '• Deleted accounts: Up to 30 days for recovery',
    '• Legal requirements: As required by applicable laws',
    // TODO: Verify
    '• Anonymized data: May be retained indefinitely for research',
    _,
    'You can request immediate deletion by contacting support.',
  ),
  updatesToThisPolicy: squash(
    'We may update this Privacy Policy from time to time. We will notify you of any material changes by:',
    _,
    '• Posting the new policy on this page',
    '• Sending an email notification',
    '• Displaying an in-app notification',
    _,
    `Your continued use of ${values.appName} after changes constitutes acceptance of the updated policy.`,
  ),
  contactTitle: 'Questions?',
  contactText:
    'If you have any questions about this Privacy Policy, please contact us:',
  contactAddress: merge(
    `${values.appName}`,
    values.address.street,
    `${values.address.city}, ${values.address.state} ${values.address.zip}`,
  ),
} as const;

export default privacyAndPolicy;

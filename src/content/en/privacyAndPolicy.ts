import { squash, merge } from '@src/content/helpers';
import values from '@src/values';
import { isDemo } from '@src/utils/featureFlags';

const lastUpdated = 'December 20, 2026' as const;

const { _, guard } = squash;

const privacyAndPolicy = {
  title: 'Privacy Policy',
  lastUpdated: `Last updated: ${lastUpdated}`,
  introduction: merge(
    `${values.appName} ("we," "our," or "us") is a collaboration platform for physicians.`,
    'This Privacy Policy explains what data the app stores, how it is used and who can see it.',
    guard(
      merge(
        'This is a public demo: every visit gets a private sandbox filled with sample data, which is deleted after 2 hours without use, or 6 hours after it was created at the latest.',
        'Do not enter real personal or patient data. This text is a sample and not a legal agreement.',
      ),
      isDemo(),
    ),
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
    'We store information you provide:',
    _,
    '• Account information (name, email, username, password)',
    '• Professional details (hospital, specialization, experience, bio, photo)',
    '• Content you create (cases, images, discussions, comments, saved posts)',
    '• Messages you send to other physicians',
    '• Verification details if you request verification (institution, credentials, license number, note)',
    '• Your privacy settings',
    _,
    'We also keep a short label of each device you sign in from (for example "Chrome on Windows") and when it was last active, to show your active sessions and online status.',
    'We do not collect your location.',
  ),
  howWeUseYourInformation: squash(
    'We use your information to:',
    _,
    '• Provide the app and let physicians collaborate',
    '• Show your profile, cases, discussions and online status according to your settings',
    '• Let moderators review verification requests and reports',
    '• Keep the platform safe, including rate limits and moderation',
    '• Run drug lookups and interaction checks, and AI features such as case recommendations',
  ),
  informationSharing: squash(
    'Who can see your data:',
    _,
    '• Other signed-in physicians see your profile, cases, discussions and comments',
    '• Messages are visible to the people in the conversation and to administrators',
    '• Moderators and administrators see reports and verification requests',
    _,
    'Text you submit to drug lookups is sent to the public DailyMed and openFDA services.',
    'Text of AI features (such as case recommendations and interaction checks) is sent to the AI model provider configured by the operator.',
    'Drug interaction checks send the drug labels and names you choose, case recommendations send the case you ask about.',
    _,
    'We do not sell your data and the app has no advertising.',
  ),
  dataSecurity: squash(
    'What the app does to protect your data:',
    _,
    '• Passwords are stored hashed and are never shown',
    '• Password length rules and sign-in rate limits',
    '• Access is checked on every request, and signing out ends your session on every device',
    '• Production servers redirect to HTTPS',
    '• Uploaded files are scanned for malware when the server has scanning enabled',
    _,
    'Messages are not end-to-end encrypted. No system is perfectly secure, so do not share identifiable patient information.',
  ),
  yourRights: squash(
    'You can:',
    _,
    '• Edit your profile at any time',
    '• Choose whether others see your online status and whether they can message you (Privacy & Security)',
    '• Block other users',
    '• Delete your account (Privacy & Security > Delete Account)',
    _,
    `For anything else, contact ${values.email.support}.`,
  ),
  dataRetention: squash(
    'When you delete your account:',
    _,
    '• Your email, username, name, bio, workplace, specialty, credentials, verification request, saved posts and photo are removed or replaced, and you are signed out everywhere',
    '• Content you posted may remain, shown under the name "Deleted user"',
    _,
    'While your account exists, we keep your data.',
    guard(
      'In this demo, every sandbox and all of its data is deleted after 2 hours without use, or 6 hours after it was created at the latest.',
      isDemo(),
    ),
  ),
  updatesToThisPolicy: squash(
    'When this policy changes, the new version is published on this page with its date.',
    `Continued use of ${values.appName} after a change means you accept the updated policy.`,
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

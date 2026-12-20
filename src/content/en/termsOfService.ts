import { squash, merge } from '@src/content/helpers';
import values from '@src/values';
import { shouldShowBoldStatements } from '@src/utils/featureFlags';

const { _, guard } = squash;

const lastUpdated = 'January 1, 2026' as const;

const termsOfService = {
  title: 'Terms of Service',
  lastUpdated: `Effective: ${lastUpdated}`,
  sections: {
    eligibility: {
      title: 'Eligibility',
      body: squash(
        `To use ${values.appName}, you must:`,
        _,
        '• Be a licensed healthcare professional',
        '• Provide accurate credential information',
        '• Complete our verification process',
        '• Be at least 18 years of age',
        '• Have legal authority to practice medicine',
        _,
        'We reserve the right to verify your credentials and may suspend accounts that provide false information.',
      ),
    },
    accountResponsibilities: {
      title: 'Account Responsibilities',
      body: squash(
        'You are responsible for:',
        _,
        '• Maintaining the confidentiality of your account',
        '• All activities that occur under your account',
        '• Notifying us immediately of unauthorized access',
        '• Keeping your professional information current',
        '• Using a strong, unique password',
      ),
    },
    professionalConduct: {
      title: 'Professional Conduct',
      body: squash(
        `When using ${values.appName}, you agree to:`,
        _,
        '• Maintain professional and respectful communication',
        '• Provide accurate and evidence-based information',
        '• Respect patient confidentiality at all times',
        '• Never share identifiable patient information',
        '• Report inaccurate or harmful content',
        '• Comply with all applicable medical regulations',
        '• Acknowledge limitations of remote consultations',
      ),
    },
    patientPrivacyAndHIPAA: {
      title: merge(
        'Patient Privacy',
        guard('& HIPAA', shouldShowBoldStatements('hipaa')),
      ),
      body: squash(
        'You must comply with HIPAA and all applicable privacy laws:',
        _,
        '• Never share Protected Health Information (PHI)',
        '• De-identify all patient information in cases',
        '• Use case studies for educational purposes only',
        '• Obtain proper consent when required',
        '• Report any suspected privacy breaches',
      ),
    },
    contentGuidelines: {
      title: 'Content Guidelines',
      body: squash(
        'Content you share must:',
        _,
        '• Be accurate and evidence-based',
        '• Not infringe on intellectual property rights',
        '• Not contain spam or promotional material',
        '• Not include malicious or harmful content',
        '• Comply with professional medical standards',
      ),
    },
    intellectualProperty: {
      title: 'Intellectual Property',
      body: squash(
        `${values.appName} owns all platform content and technology`,
        _,
        '• You retain rights to content you create',
        '• You grant us license to display your content',
        '• You may not copy or reproduce platform features',
        '• Trademarks and logos are protected',
      ),
    },
    limitationOfLiability: {
      title: 'Limitation of Liability',
      body: squash(
        `${values.appName} is provided "as is" without warranties:`,
        _,
        '• We do not guarantee accuracy of user content',
        '• We are not liable for clinical decisions',
        '• We are not responsible for third-party content',
        '• Our liability is limited to the fullest extent by law',
        '• We do not provide medical advice or diagnosis',
      ),
    },
    termination: {
      title: 'Termination',
      body: squash(
        'We may terminate or suspend your account for:',
        _,
        '• Violation of these Terms',
        '• Unprofessional conduct',
        '• False credential information',
        '• Privacy or security breaches',
        '• Extended periods of inactivity',
      ),
    },
    changesToTerms: {
      title: 'Changes to Terms',
      body: squash(
        'We may update these Terms at any time:',
        _,
        '• We will notify you of material changes',
        '• Continued use constitutes acceptance',
        '• You may terminate if you disagree with changes',
        '• Previous versions available upon request',
      ),
    },
  },
  welcome: `Welcome to ${values.appName}`,
  introduction: merge(
    `By accessing or using ${values.appName}, you agree to be bound by these Terms of Service.`,
    'Please read them carefully before using our platform.',
  ),
  warningTitle: 'Important Notice',
  warningText: merge(
    `${values.appName} is a collaboration tool for healthcare professionals.`,
    'It is NOT intended to replace professional medical judgment.',
    'All clinical decisions remain the responsibility of the treating physician.',
  ),
  agreement: squash(
    `By using ${values.appName}, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.`,
  ),
  questions: 'Questions about these terms?',
} as const;

export default termsOfService;

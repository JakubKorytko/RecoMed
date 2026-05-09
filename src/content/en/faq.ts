import { merge } from '@src/content/helpers';
import values from '@src/values';
import {
  shouldShowBoldStatements,
  shouldShowPrivacySecurityPage,
  shouldShowVerificationSection,
} from '@src/utils/featureFlags';

const { guard, ifElse } = merge;

const faq = {
  title: 'Frequently Asked Questions',
  questions: {
    howToShareMedicalCase: {
      question: 'How do I share a medical case?',
      answer: merge(
        'Tap the "+" button on the Cases tab or use the "New Case" quick action on the Home screen.',
        'Fill in the patient details (de-identified), symptoms, and any relevant medical images.',
        'Your case will be visible to other verified physicians.',
      ),
    },
    howIsMyDataProtected: {
      question: 'How is my data protected?',
      answer: merge(
        guard(
          merge(
            `${values.appName} uses end-to-end encryption for all communications,`,
            'AES-256 encryption for stored data and maintains HIPAA-compliant infrastructure.',
          ),
          shouldShowBoldStatements('hipaa'),
        ),
        'We never sell your data and regularly conduct security audits.',
      ),
    },
    howToGetVerifiedAsAPhysician: {
      question: 'How to get verified as a physician?',
      answer: ifElse(
        merge(
          'During signup, provide your medical license number, NPI, and institution details.',
          "Our team verifies credentials within 24-48 hours. You'll receive an email once verified.",
        ),
        merge(
          'Currently, the verification process is not fully implemented.',
          'While there may be some cases where particular people are verified due to direct contact, it is planned to make it widely available.',
        ),
        shouldShowVerificationSection(),
      ),
    },
    canIUseRecoMedForOfficialMedicalAdvice: {
      question: `Can I use ${values.appName} for official medical advice?`,
      answer: merge(
        `${values.appName} is designed for peer collaboration and education, not for providing official medical advice.`,
        'All clinical decisions remain the responsibility of the treating physician. Always use professional judgment.',
      ),
    },
    howToMessageAnotherPhysician: {
      question: 'How do I message another physician?',
      answer: merge(
        'Visit their profile by tapping their name or avatar anywhere in the app, then tap "Message".',
        'You can also find physicians in the Community tab or start a conversation from the Messages tab.',
      ),
    },
    whatShouldIDoIfISeeInappropriateContent: {
      question: 'What should I do if I see inappropriate content?',
      answer: merge(
        'Tap the flag icon on any case, discussion, or message.',
        'Describe the issue and our moderation team will review it as fast as possible.',
      ),
    },
    howToDeleteMyAccount: {
      question: 'How do I delete my account?',
      answer: merge(
        ifElse(
          'Go to Profile > Privacy & Security > Delete Account.',
          'Go to Profile > Delete Account and fill out the form.',
          shouldShowPrivacySecurityPage(),
        ),
        'Note that this action is permanent and will remove all your cases, discussions, and messages.',
      ),
    },
    canIUseRecoMedOffline: {
      question: `Can I use ${values.appName} offline?`,
      answer: merge(
        `${values.appName} requires an internet connection to function.`,
        'However, previously viewed content may be cached and available for a limited time offline.',
      ),
    },
  },
} as const;

export default faq;

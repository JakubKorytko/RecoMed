import { merge } from '@src/content/helpers';
import values from '@src/values';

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
        // TODO: Verify
        `${values.appName} uses end-to-end encryption for all communications,`,
        'AES-256 encryption for stored data and maintains HIPAA-compliant infrastructure.',
        // TODO: Verify
        'We never sell your data and regularly conduct security audits.',
      ),
    },
    howToGetVerifiedAsAPhysician: {
      question: 'How to get verified as a physician?',
      answer: merge(
        // TODO: Verify
        'During signup, provide your medical license number, NPI, and institution details.',
        // TODO: Verify
        "Our team verifies credentials within 24-48 hours. You'll receive an email once verified.",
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
        // TODO: Verify
        'Tap the three-dot menu on any case, discussion, or message and select "Report".',
        // TODO: Verify
        'Describe the issue and our moderation team will review it within 24 hours.',
      ),
    },
    howToDeleteMyAccount: {
      question: 'How do I delete my account?',
      answer: merge(
        // TODO: Verify
        'Go to Profile > Privacy & Security > Delete Account.',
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

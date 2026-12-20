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
        'Your case will be visible to other signed-in physicians.',
      ),
    },
    howIsMyDataProtected: {
      question: 'How is my data protected?',
      answer: merge(
        'Passwords are stored hashed, access is checked on every request and sign-in attempts are rate limited.',
        'Messages are not end-to-end encrypted, so do not share identifiable patient information.',
        `${values.appName} does not sell your data.`,
      ),
    },
    howToGetVerifiedAsAPhysician: {
      question: 'How to get verified as a physician?',
      answer: merge(
        'Open Profile > Verification and send your institution, credentials and license number.',
        'A moderator reviews the request and approves or rejects it, and you can see the result on the same page.',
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
        'Go to Profile > Privacy & Security > Delete Account.',
        'This is permanent: your personal details are removed, and what you posted stays under the name "Deleted user".',
      ),
    },
    canIUseRecoMedOffline: {
      question: `Can I use ${values.appName} offline?`,
      answer: merge(
        `${values.appName} requires an internet connection to function.`,
      ),
    },
  },
} as const;

export default faq;

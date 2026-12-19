import { merge } from '@src/content/helpers';

const interactionChecker = {
  title: 'Interaction Checker',
  searching: 'Searching...',
  howToUse: {
    title: 'How to Use',
    message: merge(
      'Add up to 5 medications to check for potential drug-drug interactions.',
      'This is a quick AI lookup, so verify any concern manually before acting. It also flags important label warnings like pregnancy contraindications.',
    ),
  },
  addMedications: 'Add Medications',
  searchPlaceholder: 'Search medications...',
  category: 'Category',
  orBrowseByCategory: 'Or browse by category',
  allMedications: 'All medications',
  selectedMedications: (count: number, max: number) =>
    `Selected Medications (${count}/${max})`,
  removeMedication: 'Remove medication',
  checkInteractions: 'AI Quick Check',
  checking: 'Checking...',
  quickCheck: {
    title: 'Quick Check Only',
  },
  results: 'Results',
  importantInfo: 'Important information',
  warnings: {
    title: 'Potential Warnings',
    message:
      'These are single-drug label cautions and model-derived warnings. Review them even if there are no drug-drug interactions.',
  },
  noInteractionsFound: {
    title: 'No Interactions Found',
    message:
      'No significant drug-drug interactions were detected between the selected medications.',
  },
  missingData: {
    title: 'Interaction data incomplete',
    message: (names: string) =>
      `No readable interaction data for: ${names}. Other interactions may exist, so do not read silence as safety.`,
  },
  generalKnowledge: {
    title: 'General knowledge, unverified',
    message:
      'Notes from the AI model itself, not taken from the drug labels. Verify before relying on them.',
  },
  severity: {
    severe: 'Severe',
    moderate: 'Moderate',
    mild: 'Mild',
  },
  disclaimer: {
    title: 'Important Disclaimer',
    message: merge(
      'This tool is for informational purposes only and should not replace professional medical advice.',
      'Always consult with a qualified healthcare provider before making any medication changes.',
    ),
  },
  limitReached: {
    title: 'Limit Reached',
    message: 'You can check up to 5 drugs at a time.',
  },
  selectMoreDrugs: {
    title: 'Select More Drugs',
    message: 'Please select at least 2 medications to check for interactions.',
  },
  error: {
    title: 'Error',
    message: 'Failed to check drug interactions. Please try again.',
  },
  recommendations: {
    severe: 'Consider alternative medications or close monitoring required.',
    moderate: 'Dosage adjustment may be necessary. Monitor patient closely.',
    mild: 'No immediate action required. Continue standard monitoring.',
  },
  categories: {
    cardiovascular: 'Cardiovascular',
    antibiotics: 'Antibiotics',
    painRelief: 'Pain Relief',
    diabetes: 'Diabetes',
    mentalHealth: 'Mental Health',
    respiratory: 'Respiratory',
    gastrointestinal: 'Gastrointestinal',
  },
  searchResults: {
    noResults: 'No Medications Found',
    noResultsDescription:
      'Try adjusting your search terms or browse by category.',
  },
} as const;

export default interactionChecker;

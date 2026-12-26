import { squash } from '@src/content/helpers';
import values from '@src/values';

import type { APITypes } from '@api';

const { _ } = squash;

const drugLookup = {
  title: 'Drug Lookup',
  searching: 'Searching...',
  loadingMedications: 'Loading medications...',
  searchPlaceholder: 'Search medications...',
  recentSearches: 'Recent Searches',
  clearRecentSearches: 'Clear all',
  noRecentSearches: 'No recent searches yet.',
  recentSearchesLoadFailed: 'Could not load recent searches.',
  retryLoadRecentSearches: 'Retry',
  browseByCategory: 'Browse by Category',
  allMedications: 'All Medications',
  interactionChecker: {
    title: 'Interaction Checker',
    subtitle: 'Check for interactions between multiple medications',
    button: 'Check Interactions',
  },
  drugDetail: {
    indications: 'Indications',
    contraindications: 'Contraindications',
    commonSideEffects: 'Common Side Effects',
    drugInteractions: 'Drug Interactions',
    labelSummaryTitle: 'Label Summary',
    warnings: 'Warnings',
    openDailyMed: 'Open DailyMed',
    noLabelInformation:
      'Detailed label information is not available for this medication yet. Open DailyMed to view the label.',
  },
  categoryResults: {
    empty: 'No medications found in this category',
  },
  searchResults: {
    noResults: 'No Medications Found',
    noResultsDescription:
      'Try adjusting your search terms or browse by category.',
  },
  categories: {
    cardiovascular: 'Cardiovascular',
    antibiotics: 'Antibiotics',
    painRelief: 'Pain Relief',
    diabetes: 'Diabetes',
    mentalHealth: 'Mental Health',
    gastrointestinal: 'Gastrointestinal',
  },
  share: {
    successTitle: 'Drug Info Shared',
    successMessage: 'Drug information link has been copied to your clipboard.',
    ok: 'OK',
    message: (drug: APITypes.Drugs.DrugInfo) =>
      squash(
        `${drug.name} (${drug.genericName})`,
        _,
        `Manufacturer: ${drug.manufacturer}`,
        `Dosage Form: ${drug.dosageForm}`,
        _,
        'Indications:',
        ...drug.indications.map((i) => `- ${i}`),
        _,
        `Learn more on ${values.appName} app.`,
      ),
  },
  prescribingInfo: {
    downloadSuccessTitle: 'PDF Downloaded',
    downloadSuccessMessage:
      'The full prescribing information PDF has been saved to your device.',
    close: 'Close',
    downloadPDF: 'Download PDF',
    fullPrescribingInformation: 'Full Prescribing Information',
    message: (drug: APITypes.Drugs.DrugInfo) => {
      const interactionsList =
        drug.interactions.length > 0
          ? drug.interactions
              .map((i) => `- ${i.drugName} (${i.severity}): ${i.description}`)
              .join('\n')
          : '- See drug interactions section';

      return squash(
        `GENERIC NAME: ${drug.genericName}`,
        _,
        `DOSAGE FORM: ${drug.dosageForm}`,
        _,
        `MANUFACTURER: ${drug.manufacturer}`,
        _,
        'INDICATIONS AND USAGE:',
        ...drug.indications.map((i) => `- ${i}`),
        _,
        'CONTRAINDICATIONS:',
        ...drug.contraindications.map((c) => `- ${c}`),
        _,
        'WARNINGS AND PRECAUTIONS:',
        '- Monitor patient closely during initial therapy',
        '- Adjust dosage based on patient response',
        '- Discontinue if adverse reactions occur',
        _,
        'ADVERSE REACTIONS:',
        ...drug.sideEffects.map((s) => `- ${s}`),
        _,
        'DRUG INTERACTIONS:',
        interactionsList,
      );
    },
  },
} as const;

export default drugLookup;

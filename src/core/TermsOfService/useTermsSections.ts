import { useContent } from '@src/context/ContentContext';
import type { LegalSectionData } from '@components/LegalDocument/types';

const KEYS = [
  ['eligibility', 'toUseRecoMed'],
  ['accountResponsibilities', 'accountResponsibilities'],
  ['professionalConduct', 'professionalConduct'],
  ['patientPrivacyAndHIPAA', 'patientPrivacyAndHIPAA'],
  ['contentGuidelines', 'contentGuidelines'],
  ['intellectualProperty', 'intellectualProperty'],
  ['limitationOfLiability', 'limitationOfLiability'],
  ['termination', 'termination'],
  ['changesToTerms', 'changesToTerms'],
] as const;

function useTermsSections(): LegalSectionData[] {
  const { content } = useContent();

  return KEYS.map(([title, body]) => ({
    id: title,
    title: content(`termsOfService.sectionTitles.${title}`),
    content: content(`termsOfService.${body}`),
  }));
}

export default useTermsSections;

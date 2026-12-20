import { useContent } from '@src/context/ContentContext';
import type { LegalSectionData } from '@components/LegalDocument/types';

// Section order is the order of the entries in the terms content.
function useTermsSections(): LegalSectionData[] {
  const { contentGroup } = useContent();
  const sections = contentGroup('termsOfService.sections');

  return Object.entries(sections).map(([id, { title, body }]) => ({
    id,
    title,
    content: body,
  }));
}

export default useTermsSections;

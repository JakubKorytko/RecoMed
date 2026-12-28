import META_SEPARATOR from '@src/constants/separators';
import { useContent } from '@src/context/ContentContext';
import { capitalize } from '@src/utils/formatters';

/** Specialty names in the chosen language, with a capitalized fallback for unknown ones. */
const useSpecialty = () => {
  const { contentGroup } = useContent();
  const names: Record<string, string> = contentGroup(
    'profile.edit.specializations',
  );

  // Accounts without a specialty carry 'none', which is not meant to be read.
  const specialtyLabel = (specialization: string): string =>
    specialization === 'none'
      ? ''
      : (names[specialization] ?? capitalize(specialization));

  const specialtyLine = (
    specialization: string,
    detail: string,
    separator = META_SEPARATOR,
  ): string =>
    [specialtyLabel(specialization), detail].filter(Boolean).join(separator);

  // The API knows specialties by key, so a typed translated name is swapped for it.
  const specialtyQuery = (query: string): string => {
    const typed = query.trim().toLowerCase();
    const match = Object.entries(names).find(
      ([, name]) => typed.length >= 4 && name.toLowerCase().startsWith(typed),
    );
    return match ? match[0] : typed;
  };

  return { specialtyLabel, specialtyLine, specialtyQuery };
};

export default useSpecialty;

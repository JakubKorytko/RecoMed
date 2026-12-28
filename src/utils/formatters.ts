import META_SEPARATOR from '@src/constants/separators';

/**
 * Capitalizes the first letter of a string
 */
const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/** Accounts without a specialty carry 'none', which is not meant to be read. */
const specialtyLabel = (specialization: string): string =>
  specialization === 'none' ? '' : capitalize(specialization);

const specialtyLine = (
  specialization: string,
  detail: string,
  separator = META_SEPARATOR,
): string =>
  [specialtyLabel(specialization), detail].filter(Boolean).join(separator);

// Many labels share a name, so the packager and the doses tell them apart.
const drugSubtitle = (drug: {
  name: string;
  genericName: string;
  manufacturer?: string;
  strength?: string;
}) =>
  [
    drug.genericName.toLowerCase() === drug.name.toLowerCase()
      ? ''
      : drug.genericName,
    drug.manufacturer,
    drug.strength,
  ]
    .filter(Boolean)
    .join(META_SEPARATOR) || undefined;
export { default as formatDateAndTime } from '@src/utils/formatDateAndTime';
export { capitalize, drugSubtitle, specialtyLabel, specialtyLine };

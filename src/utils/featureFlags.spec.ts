import {
  parseBooleanFlag,
  shouldShowAccountSecurityCopiedItems,
  shouldShowDrugCategories,
  shouldShowPrivacySecurityPage,
  shouldShowVerificationSection,
} from './featureFlags';

console.assert(parseBooleanFlag(undefined) === false);
console.assert(parseBooleanFlag('true') === true);
console.assert(parseBooleanFlag('TRUE') === true);
console.assert(parseBooleanFlag('1') === true);
console.assert(parseBooleanFlag('false') === false);
console.assert(parseBooleanFlag('0') === false);
console.assert(parseBooleanFlag('invalid', true) === true);
console.assert(parseBooleanFlag('invalid', false) === false);

console.assert(
  shouldShowAccountSecurityCopiedItems() === !shouldShowVerificationSection(),
);
console.assert(
  shouldShowPrivacySecurityPage() === shouldShowVerificationSection(),
);
console.assert(shouldShowDrugCategories() === false);

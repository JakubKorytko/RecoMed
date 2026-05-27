import {
  isPasswordResetEnabled,
  isRegistrationEnabled,
  parseBooleanFlag,
  shouldShowAccountSecurityCopiedItems,
  shouldShowDrugCategories,
  shouldShowPrivacySecurityPage,
  shouldShowVerificationSection,
} from './featureFlags';

console.assert(!parseBooleanFlag(undefined));
console.assert(parseBooleanFlag('true'));
console.assert(parseBooleanFlag('TRUE'));
console.assert(parseBooleanFlag('1'));
console.assert(!parseBooleanFlag('false'));
console.assert(!parseBooleanFlag('0'));
console.assert(parseBooleanFlag('invalid', true));
console.assert(!parseBooleanFlag('invalid', false));

console.assert(
  shouldShowAccountSecurityCopiedItems() === !shouldShowVerificationSection(),
);
console.assert(
  shouldShowPrivacySecurityPage() === shouldShowVerificationSection(),
);
console.assert(!shouldShowDrugCategories());

console.assert(isRegistrationEnabled());
console.assert(isPasswordResetEnabled());
console.assert(
  !parseBooleanFlag('false', true) && parseBooleanFlag(undefined, true),
);

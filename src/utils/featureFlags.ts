import values from '@src/values';

const parseBooleanFlag = (value: unknown, defaultValue = false) => {
  if (typeof value !== 'string') {
    return defaultValue;
  }
  const normalized = value.trim().toLowerCase();
  if (
    normalized === '1' ||
    normalized === 'true' ||
    normalized === 'yes' ||
    normalized === 'on'
  ) {
    return true;
  }
  if (
    normalized === '0' ||
    normalized === 'false' ||
    normalized === 'no' ||
    normalized === 'off'
  ) {
    return false;
  }
  return defaultValue;
};

const featureFlags = {
  betaExpandedChats: parseBooleanFlag(values.beta.expandedChats),
  betaExtendedProfile: parseBooleanFlag(values.beta.extendedProfile),
  betaMarketing: parseBooleanFlag(values.beta.marketing),
  betaDrugCategories: parseBooleanFlag(values.beta.drugCategories),
  betaBoldStatements: parseBooleanFlag(values.beta.boldStatements),
} as const;

/** Staging/production: hide self-service registration (unset → enabled in local dev). */
const isRegistrationEnabled = () =>
  parseBooleanFlag(process.env.EXPO_PUBLIC_REGISTRATION_ENABLED, true);

/** Staging/production: hide forgot-password on login (unset → enabled in local dev). */
const isPasswordResetEnabled = () =>
  parseBooleanFlag(process.env.EXPO_PUBLIC_PASSWORD_RESET_ENABLED, true);

/** Public demo: one-click sign-in, a private sandbox per visitor and no mail. */
const isDemo = () => parseBooleanFlag(process.env.EXPO_PUBLIC_DEMO, false);

const shouldShowActivePhysicians = () => featureFlags.betaDrugCategories;
const shouldShowChatExpandedActions = () => featureFlags.betaExpandedChats;
const shouldShowChatAttachmentAction = () => featureFlags.betaExpandedChats;
const shouldShowOnlineIndicators = () => featureFlags.betaExtendedProfile;
const shouldShowReputationSurfaces = () => featureFlags.betaExtendedProfile;
const shouldShowSavePostAction = () => featureFlags.betaExtendedProfile;
const shouldShowProfileFollowAction = () => featureFlags.betaExtendedProfile;
/** Share / stub report+block sheet on other users' physician profiles (requires beta). */
const shouldShowPhysicianProfileMoreMenu = () =>
  featureFlags.betaExtendedProfile;
const shouldShowVerificationSection = () => featureFlags.betaExtendedProfile;
const shouldShowPrivacySecurityPage = () => featureFlags.betaExtendedProfile;
const shouldShowAccountSecurityCopiedItems = () =>
  !featureFlags.betaExtendedProfile;
const shouldShowMarketingResources = () => featureFlags.betaMarketing;
const shouldShowDrugCategories = () => featureFlags.betaDrugCategories;
// _type should be passed for gradual rollout
const shouldShowBoldStatements = (_type: string) =>
  featureFlags.betaBoldStatements;
const shouldShowPushNotifications = () => featureFlags.betaExtendedProfile;

export {
  parseBooleanFlag,
  featureFlags,
  isRegistrationEnabled,
  isPasswordResetEnabled,
  isDemo,
  shouldShowAccountSecurityCopiedItems,
  shouldShowChatAttachmentAction,
  shouldShowChatExpandedActions,
  shouldShowMarketingResources,
  shouldShowOnlineIndicators,
  shouldShowPushNotifications,
  shouldShowPrivacySecurityPage,
  shouldShowPhysicianProfileMoreMenu,
  shouldShowProfileFollowAction,
  shouldShowActivePhysicians,
  shouldShowReputationSurfaces,
  shouldShowVerificationSection,
  shouldShowSavePostAction,
  shouldShowDrugCategories,
  shouldShowBoldStatements,
};

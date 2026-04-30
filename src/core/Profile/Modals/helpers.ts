import type { APITypes } from '@api';
import type { ModalConfig } from '@src/context/ModalContext';
import type { ThemeColors } from '@src/theme/colors';
import type { ContentFunction } from '@src/content/types';

const createNotificationModal = (
  value: boolean,
  colors: ThemeColors,
  content: ContentFunction,
) => ({
  title: value
    ? content('profile.modals.notificationsEnabled')
    : content('profile.modals.notificationsDisabled'),
  message: value
    ? content('profile.modals.notificationsEnabledMessage')
    : content('profile.modals.notificationsDisabledMessage'),
  icon: value ? ('notifications' as const) : ('notifications-off' as const),
  iconColor: value ? colors.success : colors.neutral[400],
  buttons: [{ text: content('common.ok'), primary: true }],
});

const createDarkModeModal = (
  isDarkMode: boolean,
  colors: ThemeColors,
  content: ContentFunction,
) => ({
  title: content('profile.modals.themeUpdated'),
  message: content('profile.modals.themeUpdatedMessage', isDarkMode),
  icon: !isDarkMode ? ('moon' as const) : ('sunny' as const),
  iconColor: colors.primary[500],
  buttons: [{ text: content('common.ok'), primary: true }],
});

const createSelectedLanguageModal = (
  lang: string,
  colors: ThemeColors,
  content: ContentFunction,
) => ({
  title: content('profile.modals.languageUpdated'),
  message: content('profile.modals.languageUpdatedMessage', lang),
  icon: 'language' as const,
  iconColor: colors.success,
  buttons: [{ text: content('common.ok'), primary: true }],
});

const createSignedOutModal = (
  colors: ThemeColors,
  content: ContentFunction,
) => ({
  title: content('profile.modals.signedOut'),
  message: content('profile.modals.signedOutMessage'),
  icon: 'checkmark-circle' as const,
  iconColor: colors.success,
  buttons: [{ text: content('common.ok'), primary: true }],
});

const createDocumentsSubmittedModal = (
  colors: ThemeColors,
  content: ContentFunction,
) => ({
  title: content('profile.modals.documentsSubmitted'),
  message: content('profile.modals.documentsSubmittedMessage'),
  icon: 'checkmark-circle' as const,
  iconColor: colors.success,
  buttons: [{ text: content('common.ok'), primary: true }],
});

const createPhotoUpdatedModal = (
  colors: ThemeColors,
  content: ContentFunction,
) => ({
  title: content('profile.modals.photoUpdated'),
  message: content('profile.modals.photoUpdatedMessage'),
  icon: 'checkmark-circle' as const,
  iconColor: colors.success,
  buttons: [{ text: content('common.ok'), primary: true }],
});

const createUpdateVerificationModal = (
  showModal: (config: ModalConfig) => void,
  colors: ThemeColors,
  content: ContentFunction,
) => ({
  title: content('profile.modals.updateVerification'),
  message: content('profile.modals.updateVerificationMessage'),
  icon: 'document-text' as const,
  buttons: [
    {
      text: content('profile.modals.uploadDocuments'),
      primary: true,
      onPress: () => showModal(createDocumentsSubmittedModal(colors, content)),
    },
    { text: content('common.cancel'), style: 'cancel' as const },
  ],
});

const createHandlePhotoUploadModal = (
  showModal: (config: ModalConfig) => void,
  colors: ThemeColors,
  content: ContentFunction,
) => ({
  title: content('profile.modals.changeProfilePhoto'),
  message: content('profile.modals.changeProfilePhotoMessage'),
  icon: 'camera' as const,
  buttons: [
    {
      text: content('profile.modals.takePhoto'),
      onPress: () => showModal(createPhotoUpdatedModal(colors, content)),
    },
    {
      text: content('profile.modals.chooseFromLibrary'),
      primary: true,
      onPress: () => showModal(createPhotoUpdatedModal(colors, content)),
    },
    {
      text: content('profile.modals.removePhoto'),
      style: 'destructive' as const,
    },
    { text: content('common.cancel'), style: 'cancel' as const },
  ],
});

const createHandleVerificationModal = ({
  showModal,
  colors,
  content,
  verificationStatus,
}: {
  showModal: (config: ModalConfig) => void;
  colors: ThemeColors;
  content: ContentFunction;
  verificationStatus: APITypes.User.VerificationStatus;
}) => ({
  title: content('profile.modals.verificationStatus'),
  message: content(
    'profile.modals.verificationStatusMessage',
    verificationStatus,
  ),
  icon: 'shield-checkmark' as const,
  iconColor: colors.success,
  buttons: [
    {
      text: content('profile.modals.updateDocuments'),
      onPress: () =>
        showModal(createUpdateVerificationModal(showModal, colors, content)),
    },
    { text: content('common.ok'), primary: true },
  ],
});

const createSignOutModal = ({
  showModal,
  colors,
  content,
  onConfirmSignOut,
}: {
  showModal: (config: ModalConfig) => void;
  colors: ThemeColors;
  content: ContentFunction;
  onConfirmSignOut: () => void;
}) => ({
  title: content('profile.modals.signOut'),
  message: content('profile.modals.signOutMessage'),
  icon: 'log-out' as const,
  iconColor: colors.error,
  buttons: [
    { text: content('common.cancel'), style: 'cancel' as const },
    {
      text: content('profile.modals.signOut'),
      style: 'destructive' as const,
      onPress: () => {
        onConfirmSignOut();
        showModal(createSignedOutModal(colors, content));
      },
    },
  ],
});

export {
  createNotificationModal,
  createDarkModeModal,
  createSelectedLanguageModal,
  createSignedOutModal,
  createDocumentsSubmittedModal,
  createPhotoUpdatedModal,
  createUpdateVerificationModal,
  createHandlePhotoUploadModal,
  createHandleVerificationModal,
  createSignOutModal,
};

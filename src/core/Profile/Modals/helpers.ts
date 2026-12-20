import type { CreateSignOutModalArgs } from '#app/Profile/Modals/types';
import type { ModalConfig } from '@src/context/types';
import type { ThemeColors } from '@src/theme/colors';
import type { ContentFunction } from '@src/content/types';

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

const createSignOutModal = ({
  showModal,
  colors,
  content,
  onConfirmSignOut,
}: CreateSignOutModalArgs) => ({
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
  createSignedOutModal,
  createPhotoUpdatedModal,
  createHandlePhotoUploadModal,
  createSignOutModal,
};

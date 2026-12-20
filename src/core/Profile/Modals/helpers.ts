import type { CreateSignOutModalArgs } from '#app/Profile/Modals/types';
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

export { createSignedOutModal, createSignOutModal };

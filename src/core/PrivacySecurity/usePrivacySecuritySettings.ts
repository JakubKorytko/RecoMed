import { useEffect, useState } from 'react';
import { useAppRouter } from '@navigation';
import { useTheme } from '@src/context/ThemeContext';
import { useModal } from '@src/context/ModalContext';
import { useContent } from '@src/context/ContentContext';
import { shouldShowPrivacySecurityPage } from '@src/utils/featureFlags';
import type { HandleToggle } from './types';

function usePrivacySecuritySettings() {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const { content } = useContent();

  const showExtendedProfile = shouldShowPrivacySecurityPage();
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [allowMessages, setAllowMessages] = useState(true);
  const [showActivity, setShowActivity] = useState(true);

  const handleDeleteAccount = () => {
    showModal({
      title: content('privacyAndSecurity.deleteAccountTitle'),
      message: content('privacyAndSecurity.deleteAccountConfirmationMessage'),
      icon: 'warning',
      iconColor: colors.error,
      buttons: [
        { text: content('privacyAndSecurity.cancel'), style: 'cancel' },
        {
          text: content('privacyAndSecurity.deleteAccount'),
          style: 'destructive',
          onPress: () =>
            showModal({
              title: content(
                'privacyAndSecurity.deleteAccountConfirmationTitle',
              ),
              message: content(
                'privacyAndSecurity.deleteAccountConfirmationContact',
              ),
              icon: 'mail-outline',
              buttons: [
                { text: content('privacyAndSecurity.ok'), primary: true },
              ],
            }),
        },
      ],
    });
  };

  const handleToggle: HandleToggle = (setting, value, setter) => {
    setter(value);
    showModal({
      title: content('privacyAndSecurity.settingUpdated'),
      message: content(
        'privacyAndSecurity.settingUpdatedMessage',
        setting,
        value,
      ),
      icon: value ? 'checkmark-circle' : 'close-circle',
      iconColor: value ? colors.success : colors.neutral[400],
      buttons: [{ text: content('privacyAndSecurity.ok'), primary: true }],
    });
  };

  useEffect(() => {
    if (!showExtendedProfile) {
      router.replace('/(tabs)/profile');
    }
  }, [router, showExtendedProfile]);

  return {
    showExtendedProfile,
    showOnlineStatus,
    allowMessages,
    showActivity,
    setShowOnlineStatus,
    setAllowMessages,
    setShowActivity,
    handleToggle,
    handleDeleteAccount,
  };
}

export default usePrivacySecuritySettings;

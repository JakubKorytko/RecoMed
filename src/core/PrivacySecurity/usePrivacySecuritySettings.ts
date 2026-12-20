import { useState } from 'react';
import { useContent } from '@src/context/ContentContext';
import { useModal } from '@src/context/ModalContext';
import { useTheme } from '@src/context/ThemeContext';
import { useAppRouter } from '@navigation';
import { APIStatus, callAPI, useAPI } from '@api';
import type { APITypes } from '@api';

const DEFAULTS: APITypes.User.PrivacySettings = {
  showOnlineStatus: true,
  allowMessages: true,
};

function usePrivacySecuritySettings() {
  const router = useAppRouter();
  const { content } = useContent();
  const { colors } = useTheme();
  const { showModal } = useModal();
  const [pending, setPending] = useState<
    Partial<APITypes.User.PrivacySettings>
  >({});
  const { value: privacy, revalidate } = useAPI('user$getPrivacy', {
    placeholder: DEFAULTS,
  });
  const { value: sessions } = useAPI('user$getActiveSessions', {
    placeholder: [],
  });

  const settings = { ...privacy, ...pending };

  const updateSetting = async (
    change: Partial<APITypes.User.PrivacySettings>,
  ) => {
    setPending((current) => ({ ...current, ...change }));
    const result = await callAPI('user$updatePrivacy', {
      params: undefined,
      body: change,
    });
    if (result.status === APIStatus.success) {
      await revalidate();
    } else {
      showModal({
        title: content('chat.actionFailedTitle'),
        message: content('chat.actionFailedMessage'),
        icon: 'alert-circle-outline',
        iconColor: colors.error,
        buttons: [{ text: content('common.ok'), primary: true }],
      });
    }
    setPending({});
  };

  return {
    showOnlineStatus: settings.showOnlineStatus,
    allowMessages: settings.allowMessages,
    sessions,
    setShowOnlineStatus: (next: boolean) =>
      updateSetting({ showOnlineStatus: next }),
    setAllowMessages: (next: boolean) => updateSetting({ allowMessages: next }),
    openAccountSecurity: () => router.push('/settings/account-security'),
  };
}

export default usePrivacySecuritySettings;

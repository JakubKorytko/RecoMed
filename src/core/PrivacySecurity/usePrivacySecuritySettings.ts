import { useState } from 'react';
import { useAppRouter } from '@navigation';
import { APIStatus, callAPI, useAPI } from '@api';
import type { APITypes } from '@api';

const DEFAULTS: APITypes.User.PrivacySettings = {
  showOnlineStatus: true,
  allowMessages: true,
};

function usePrivacySecuritySettings() {
  const router = useAppRouter();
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

import { useEffect, useState } from 'react';
import { useAppRouter } from '@navigation';
import { shouldShowPrivacySecurityPage } from '@src/utils/featureFlags';
import type { HandleToggle } from './types';

function usePrivacySecuritySettings() {
  const router = useAppRouter();

  const showExtendedProfile = shouldShowPrivacySecurityPage();
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [allowMessages, setAllowMessages] = useState(true);
  const [showActivity, setShowActivity] = useState(true);

  const handleDeleteAccount = () => {
    router.push('/settings/account-security');
  };

  const handleToggle: HandleToggle = (_setting, value, setter) => {
    setter(value);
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

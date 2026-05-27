import { usePathname } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppRouter } from '@navigation';
import { APIStatus, Unauthorized } from '@api';
import Storage from '@src/Storage';
import {
  isPasswordResetEnabled,
  isRegistrationEnabled,
} from '@src/utils/featureFlags';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import { getProfileCompletionRedirect } from './profileCompletionGuard';
import styles from './styles';

function AuthGate() {
  const router = useAppRouter();
  const pathname = usePathname();
  const { colors } = useTheme();
  const { currentUser, currentUserStatus, refreshCurrentUser } = useDataBank();
  const [hasStoredToken, setHasStoredToken] = useState<boolean | null>(null);
  const [authRetryAttempted, setAuthRetryAttempted] = useState(false);

  const registrationEnabled = isRegistrationEnabled();
  const passwordResetEnabled = isPasswordResetEnabled();
  const isLoginRoute = pathname === '/auth/login';
  const isRegisterRoute = registrationEnabled && pathname === '/auth/register';
  const isResetRoute =
    passwordResetEnabled && pathname === '/auth/reset-password';
  const isAuthRoute = isLoginRoute || isRegisterRoute;
  const isPublicRoute = isLoginRoute || isRegisterRoute || isResetRoute;

  useEffect(() => {
    Unauthorized.setUnauthorizedHandler(() => {
      void (async () => {
        await Storage.removeItem(Storage.keys.authToken);
        setHasStoredToken(false);
        await refreshCurrentUser();
        router.replace('/auth/login');
      })();
    });
    return () => Unauthorized.setUnauthorizedHandler(null);
  }, [refreshCurrentUser, router]);

  useEffect(() => {
    const loadTokenState = async () => {
      const token = await Storage.getItem(Storage.keys.authToken);
      setHasStoredToken(Boolean(token));
    };
    void loadTokenState();
  }, [pathname, currentUser, currentUserStatus]);

  useEffect(() => {
    if (!hasStoredToken) {
      setAuthRetryAttempted(false);
      return;
    }
    if (currentUserStatus === APIStatus.success && currentUser) {
      setAuthRetryAttempted(false);
      return;
    }
    if (
      !currentUser &&
      !authRetryAttempted &&
      (currentUserStatus === APIStatus.idle ||
        currentUserStatus === APIStatus.failed ||
        currentUserStatus === APIStatus.fatal)
    ) {
      setAuthRetryAttempted(true);
      void refreshCurrentUser();
    }
  }, [
    hasStoredToken,
    currentUser,
    currentUserStatus,
    authRetryAttempted,
    refreshCurrentUser,
  ]);

  useEffect(() => {
    if (hasStoredToken === null) return;
    if (!hasStoredToken && !isPublicRoute) {
      router.replace('/auth/login');
      return;
    }
    if (
      hasStoredToken &&
      !currentUser &&
      authRetryAttempted &&
      (currentUserStatus === APIStatus.failed ||
        currentUserStatus === APIStatus.fatal)
    ) {
      void Storage.removeItem(Storage.keys.authToken);
      setHasStoredToken(false);
      if (!isPublicRoute) {
        router.replace('/auth/login');
      }
      return;
    }
    if (
      hasStoredToken &&
      currentUserStatus === APIStatus.success &&
      currentUser &&
      isAuthRoute
    ) {
      router.replace('/(tabs)');
    }

    if (
      hasStoredToken &&
      currentUserStatus === APIStatus.success &&
      currentUser
    ) {
      const nextRoute = getProfileCompletionRedirect({
        pathname,
        isAuthRoute: isAuthRoute || isResetRoute,
        isProfileComplete: currentUser.isProfileComplete,
      });
      if (nextRoute) {
        router.replace(nextRoute);
      }
    }
  }, [
    currentUser,
    currentUserStatus,
    hasStoredToken,
    pathname,
    isAuthRoute,
    isPublicRoute,
    isResetRoute,
    router,
    authRetryAttempted,
  ]);

  const shouldBlockProtectedRoute =
    !isAuthRoute &&
    !isPublicRoute &&
    (hasStoredToken === null ||
      !hasStoredToken ||
      (!currentUser &&
        (currentUserStatus === APIStatus.loading ||
          currentUserStatus === APIStatus.idle)));

  if (shouldBlockProtectedRoute) {
    return (
      <View
        style={[
          StyleSheet.absoluteFillObject,
          styles.blocker,
          { backgroundColor: colors.background.primary },
        ]}
      />
    );
  }

  return null;
}

export default AuthGate;

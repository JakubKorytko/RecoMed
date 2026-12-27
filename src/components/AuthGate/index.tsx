import { usePathname } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppRouter } from '@navigation';
import { APIStatus, Unauthorized } from '@api';
import Storage from '@src/Storage';
import {
  isPasswordResetEnabled,
  isRegistrationEnabled,
} from '@src/utils/featureFlags';
import LoadingSpinner from '@components/LoadingSpinner';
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
  // eslint-disable-next-line no-restricted-syntax -- Starts the retry once without a render in between
  const retryStartedRef = useRef(false);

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
        if (router.canDismiss()) router.dismissAll();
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

  const isSignedIn = currentUserStatus === APIStatus.success && currentUser;
  if (authRetryAttempted && (!hasStoredToken || isSignedIn)) {
    setAuthRetryAttempted(false);
  }

  useEffect(() => {
    if (!hasStoredToken || isSignedIn) {
      retryStartedRef.current = false;
      return;
    }
    if (
      !currentUser &&
      !retryStartedRef.current &&
      (currentUserStatus === APIStatus.idle ||
        currentUserStatus === APIStatus.failed ||
        currentUserStatus === APIStatus.fatal)
    ) {
      retryStartedRef.current = true;
      // Marked as attempted only once it settled, so the token survives until then.
      void refreshCurrentUser().then(() => setAuthRetryAttempted(true));
    }
  }, [
    hasStoredToken,
    isSignedIn,
    currentUser,
    currentUserStatus,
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
      void Storage.removeItem(Storage.keys.authToken).then(() =>
        setHasStoredToken(false),
      );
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
        needsRecoveryCode: currentUser.needsRecoveryCode,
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
          StyleSheet.absoluteFill,
          styles.blocker,
          { backgroundColor: colors.background.primary },
        ]}
      >
        <LoadingSpinner fullScreen />
      </View>
    );
  }

  return null;
}

export default AuthGate;

import { usePathname, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { APIStatus } from '@api';
import Storage from '@src/Storage';
import { useDataBank } from '@src/context/DataBankContext';
import { useTheme } from '@src/context/ThemeContext';
import { getProfileCompletionRedirect } from './profileCompletionGuard';

function AuthGate() {
  const router = useRouter();
  const pathname = usePathname();
  const { colors } = useTheme();
  const { currentUser, currentUserStatus, refreshCurrentUser } = useDataBank();
  const [hasStoredToken, setHasStoredToken] = useState<boolean | null>(null);
  const [authRetryAttempted, setAuthRetryAttempted] = useState(false);
  const isAuthRoute = pathname === '/login' || pathname === '/register';
  const isPublicRoute = isAuthRoute || pathname === '/reset-password';

  useEffect(() => {
    const loadTokenState = async () => {
      const token = await Storage.getItem(Storage.keys.authToken);
      setHasStoredToken(Boolean(token));
    };
    void loadTokenState();
  }, [pathname]);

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
      hasStoredToken &&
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
      router.replace('/login' as never);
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
      if (!isPublicRoute) {
        router.replace('/login' as never);
      }
      return;
    }
    if (
      hasStoredToken &&
      currentUserStatus === APIStatus.success &&
      currentUser &&
      isAuthRoute
    ) {
      router.replace('/(tabs)' as never);
    }

    if (
      hasStoredToken &&
      currentUserStatus === APIStatus.success &&
      currentUser
    ) {
      const nextRoute = getProfileCompletionRedirect({
        pathname,
        isAuthRoute: isAuthRoute || pathname === '/reset-password',
        isProfileComplete: currentUser.isProfileComplete,
      });
      if (nextRoute) {
        router.replace(nextRoute as never);
      }
    }
  }, [
    currentUser,
    currentUserStatus,
    hasStoredToken,
    pathname,
    isAuthRoute,
    isPublicRoute,
    router,
    authRetryAttempted,
  ]);

  const shouldBlockProtectedRoute =
    !isAuthRoute &&
    !isPublicRoute &&
    (hasStoredToken === null ||
      !hasStoredToken ||
      (hasStoredToken &&
        !currentUser &&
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

const styles = StyleSheet.create({
  blocker: {
    zIndex: 9999,
  },
});

export default AuthGate;

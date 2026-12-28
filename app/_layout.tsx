import { useFonts } from 'expo-font';
import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StrictMode, useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import Head from 'expo-router/head';
import { APIStatus } from '@api';
import ThemeProvider, { useTheme } from '@src/context/ThemeContext';
import ModalProvider from '@src/context/ModalContext';
import DataBankProvider, { useDataBank } from '@src/context/DataBankContext';
import ContentProvider from '@src/context/ContentContext';
import { NotificationsDrawerProvider } from '@src/context/NotificationsDrawerContext';
import AuthGate from '@components/AuthGate';
import ErrorBoundary from '@components/ErrorBoundary';
import refs from '@src/refs';
import { fontAssets } from '@src/theme/fonts';
import useShortcut from '@src/utils/useShortcut';
import useDevSettingsModal from '#app/Development/DevSettings/useDevSettingsModal';
import AuthenticatedShell from '#app/RootLayout/AuthenticatedShell';
import NotificationListener from '#app/Notifications/NotificationListener';
import DevSettingsBanner from '@components/DevSettingsBanner';
import values from '@src/values';
import DemoNotice from '@src/demo/DemoNotice';
import RecoveryCodeScreen from '@src/demo/RecoveryCodeScreen';
import {
  isDemo,
  isPasswordResetEnabled,
  isRegistrationEnabled,
} from '@src/utils/featureFlags';

function RootLayoutContent() {
  const pathname = usePathname();
  const { isDarkMode, colors } = useTheme();
  const { currentUser, currentUserStatus } = useDataBank();
  const invokeModal = useDevSettingsModal();
  useShortcut(['ctrl', 'd'], invokeModal);

  // Android shows the window color behind the system bars.
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.background.primary);
  }, [colors.background.primary]);
  const isAuthenticated =
    currentUserStatus === APIStatus.success && currentUser !== null;
  const isAuthScreen =
    pathname === '/auth/login' ||
    (isRegistrationEnabled() && pathname === '/auth/register') ||
    (isPasswordResetEnabled() && pathname === '/auth/reset-password');
  // An overlay, because a redirect while the tabs mount crashes Android.
  const needsRecoveryCode =
    isAuthenticated && !isAuthScreen && currentUser.needsRecoveryCode === true;
  const showPersistentNav =
    isAuthenticated && !isAuthScreen && !needsRecoveryCode;

  const rootStack = (
    <Stack
      screenLayout={({ children }) => <ErrorBoundary>{children}</ErrorBoundary>}
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background.primary },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="auth/login" options={{ presentation: 'card' }} />
      <Stack.Screen name="auth/register" options={{ presentation: 'card' }} />
      <Stack.Screen
        name="auth/reset-password"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="settings/account-security"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="case/[id]"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="discussion/[id]"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="physicians/[id]"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="messages/[id]"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      {/* iOS cannot show an alert over a screen presented as a sheet. */}
      <Stack.Screen
        name="case/new"
        options={{
          presentation: 'card',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="discussion/new"
        options={{
          presentation: 'card',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="settings/notifications"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="tools/drug-lookup"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="auth/complete-profile"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="settings/edit-profile"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="admin/moderation"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="settings/privacy-security"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="settings/privacy-policy"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="settings/terms-of-service"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="support/help-center"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="support/video-tutorials"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="support/about"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="tools/interaction-checker"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="physicians/all"
        options={{ presentation: 'card', animation: 'slide_from_right' }}
      />
    </Stack>
  );

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      {Platform.OS === 'web' ? (
        <Head>
          <title>{values.appName}</title>
        </Head>
      ) : null}
      <AuthGate />
      {isDemo() ? <DemoNotice /> : null}
      {values.env === 'development' ? <DevSettingsBanner /> : null}
      <StatusBar style={isDarkMode ? refs.theme.light : refs.theme.dark} />
      <NotificationListener />
      <AuthenticatedShell showPersistentNav={showPersistentNav}>
        {rootStack}
      </AuthenticatedShell>
      {needsRecoveryCode ? (
        <View style={StyleSheet.absoluteFill}>
          <RecoveryCodeScreen />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);

  if (!fontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <KeyboardProvider>
          <StrictMode>
            <ContentProvider>
              <DataBankProvider>
                <ThemeProvider>
                  <NotificationsDrawerProvider>
                    <ModalProvider>
                      <RootLayoutContent />
                    </ModalProvider>
                  </NotificationsDrawerProvider>
                </ThemeProvider>
              </DataBankProvider>
            </ContentProvider>
          </StrictMode>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
});

export default RootLayout;

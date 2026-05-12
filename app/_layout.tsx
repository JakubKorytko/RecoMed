import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StrictMode } from 'react';
import { APIStatus } from '@api';
import ThemeProvider, { useTheme } from '@src/context/ThemeContext';
import ModalProvider from '@src/context/ModalContext';
import DataBankProvider, { useDataBank } from '@src/context/DataBankContext';
import ContentProvider from '@src/context/ContentContext';
import { NotificationsDrawerProvider } from '@src/context/NotificationsDrawerContext';
import AuthGate from '@components/AuthGate';
import PersistentNavBar from '@components/PersistentNavBar';
import NotificationsDrawer from '#app/Notifications/NotificationsDrawer';
import NotificationListener from '#app/Notifications/NotificationListener';
import refs from '@src/refs';
import useShortcut from '@src/utils/useShortcut/index.web';
import useDevSettingsModal from '#app/Development/DevSettings/useDevSettingsModal';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';

function RootLayoutContent() {
  const pathname = usePathname();
  const { isDarkMode, colors } = useTheme();
  const { currentUser, currentUserStatus } = useDataBank();
  const { isWide } = useResponsiveLayout();
  const invokeModal = useDevSettingsModal();
  useShortcut(['ctrl', 'd'], invokeModal);
  const isAuthenticated =
    currentUserStatus === APIStatus.success && currentUser != null;
  const isAuthScreen =
    pathname === '/auth/login' ||
    pathname === '/auth/register' ||
    pathname === '/auth/reset-password';
  const showPersistentNav = isAuthenticated && !isAuthScreen;

  const rootStack = (
    <Stack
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
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="discussion/[id]"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="physicians/[id]"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="messages/[id]"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="case/new"
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="discussion/new"
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="settings/notifications"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="tools/drug-lookup"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="auth/complete-profile"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="settings/edit-profile"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="admin/moderation"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="settings/privacy-security"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="settings/privacy-policy"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="settings/terms-of-service"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="support/help-center"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="support/about"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="tools/interaction-checker"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="physicians/all"
        options={{
          presentation: 'card',
          animation: 'slide_from_right',
        }}
      />
    </Stack>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <AuthGate />
      <StatusBar style={isDarkMode ? refs.theme.light : refs.theme.dark} />
      {showPersistentNav ? (
        <View
          style={[
            styles.authenticatedShell,
            isWide
              ? styles.authenticatedShellWide
              : styles.authenticatedShellNarrow,
          ]}
        >
          {isWide ? (
            <>
              <PersistentNavBar />
              <View style={styles.authenticatedContent}>{rootStack}</View>
            </>
          ) : (
            <>
              <View style={styles.authenticatedContent}>{rootStack}</View>
              <PersistentNavBar />
            </>
          )}
          <NotificationsDrawer />
        </View>
      ) : (
        rootStack
      )}
    </SafeAreaView>
  );
}

function RootLayout() {
  return (
    <SafeAreaProvider>
      <StrictMode>
        <ContentProvider>
          <DataBankProvider>
            <ThemeProvider>
              <NotificationsDrawerProvider>
                <ModalProvider>
                  <NotificationListener />
                  <RootLayoutContent />
                </ModalProvider>
              </NotificationsDrawerProvider>
            </ThemeProvider>
          </DataBankProvider>
        </ContentProvider>
      </StrictMode>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  authenticatedShell: {
    flex: 1,
  },
  authenticatedShellWide: {
    flexDirection: 'row',
  },
  authenticatedShellNarrow: {
    flexDirection: 'column',
  },
  authenticatedContent: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
  },
});

export default RootLayout;

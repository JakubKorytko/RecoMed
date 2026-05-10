import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StrictMode } from 'react';
import ThemeProvider, { useTheme } from '@src/context/ThemeContext';
import ModalProvider from '@src/context/ModalContext';
import DataBankProvider from '@src/context/DataBankContext';
import ContentProvider from '@src/context/ContentContext';
import AuthGate from '@components/AuthGate';
import NotificationListener from '#app/Notifications/NotificationListener';
import refs from '@src/refs';
import useShortcut from '@src/utils/useShortcut/index.web';
import useDevSettingsModal from '#app/Development/DevSettings/useDevSettingsModal';

function RootLayoutContent() {
  const { isDarkMode, colors } = useTheme();
  const invokeModal = useDevSettingsModal();
  useShortcut(['ctrl', 'd'], invokeModal);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <AuthGate />
      <StatusBar style={isDarkMode ? refs.theme.light : refs.theme.dark} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background.primary },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ presentation: 'card' }} />
        <Stack.Screen name="register" options={{ presentation: 'card' }} />
        <Stack.Screen
          name="reset-password"
          options={{ presentation: 'card', animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="account-security"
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
          name="physician/[id]"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="chat/[id]"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="new-case"
          options={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />
        <Stack.Screen
          name="new-discussion"
          options={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />
        <Stack.Screen
          name="notifications"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="drug-lookup"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="complete-profile"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="edit-profile"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="moderation"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="privacy-security"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="privacy-policy"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="terms-of-service"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="help-center"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="about"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="interaction-checker"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="all-physicians"
          options={{
            presentation: 'card',
            animation: 'slide_from_right',
          }}
        />
      </Stack>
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
              <ModalProvider>
                <NotificationListener />
                <RootLayoutContent />
              </ModalProvider>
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
});

export default RootLayout;

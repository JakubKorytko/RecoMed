import React, { useEffect, useState } from 'react';
import { Platform, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import { useDataBank } from '@src/context/DataBankContext';
import { demoErrorMessage, enterDemo } from './session';
import styles from './styles';
import type { DemoRole } from './session';

const roles: DemoRole[] = ['doctor', 'admin'];

const labels = {
  doctor: 'demo.enterAsDoctor',
  admin: 'demo.enterAsAdmin',
} as const;

let autoSignedIn = false;

/** `?as=admin` signs a new window straight in as the second user. */
function DemoButtons() {
  const { as } = useLocalSearchParams<{ as?: string }>();
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const { refreshCurrentUser } = useDataBank();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const enterAs = async (role: DemoRole) => {
    setBusy(true);
    setError(null);
    try {
      await enterDemo(role);
      // On web a full load drops the errors that screens mounted before sign-in hold.
      if (Platform.OS === 'web') {
        window.location.replace('/');
        return;
      }
      await refreshCurrentUser();
      router.replace('/(tabs)');
    } catch (failure) {
      setError(demoErrorMessage(failure, content) ?? content('demo.failed'));
    }
    setBusy(false);
  };

  const autoRole =
    Platform.OS === 'web' ? roles.find((role) => role === as) : undefined;

  useEffect(() => {
    // The flag keeps a re-render from signing in a second time.
    if (!autoRole || autoSignedIn) return;
    autoSignedIn = true;
    enterDemo(autoRole)
      .then(() => window.location.replace('/'))
      .catch((failure: unknown) => {
        setError(demoErrorMessage(failure, content) ?? content('demo.failed'));
      });
  }, [autoRole, content]);

  return (
    <View style={styles.group}>
      {roles.map((role) => (
        <Interactive
          key={role}
          style={[
            styles.button,
            {
              borderColor:
                role === 'doctor' ? colors.primary[500] : colors.border.default,
              backgroundColor:
                role === 'doctor'
                  ? withAlpha(colors.primary[500], 'subtle')
                  : 'transparent',
            },
          ]}
          hoverStyle={{
            backgroundColor:
              role === 'doctor'
                ? withAlpha(colors.primary[500], 'soft')
                : colors.background.card,
          }}
          disabled={busy}
          onPress={() => {
            void enterAs(role);
          }}
        >
          <Text
            style={[
              styles.buttonText,
              {
                color:
                  role === 'doctor' ? colors.primary[500] : colors.text.primary,
              },
            ]}
          >
            {content(labels[role])}
          </Text>
        </Interactive>
      ))}
      {error ? (
        <Text style={[styles.text, { color: colors.error }]}>{error}</Text>
      ) : null}
      <Text style={[styles.text, { color: colors.text.tertiary }]}>
        {content('demo.orSignIn')}
      </Text>
    </View>
  );
}

export default DemoButtons;

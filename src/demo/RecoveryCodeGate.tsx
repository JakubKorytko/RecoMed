import React, { useState } from 'react';
import { Text, View, Platform } from 'react-native';
import FormField from '@components/FormField';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import { confirmRecoveryCode, demoErrorMessage } from './session';
import type { RecoveryCodeGateProps } from './types';

// The server ignores dashes, spaces and case in the code.
const normalize = (value: string) => value.replace(/[\s-]/g, '').toLowerCase();

/** Shows a new recovery code in place of its children, then leads to the login screen. */
function RecoveryCodeGate({
  code,
  username,
  framed = false,
  onConfirmed,
  children,
}: RecoveryCodeGateProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const [confirming, setConfirming] = useState(false);
  const [typed, setTyped] = useState('');
  const [error, setError] = useState<string>();

  if (!code) return children;

  const proceed = async () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    if (normalize(typed) !== normalize(code)) {
      setError(content('demo.codeMismatch'));
      return;
    }
    try {
      await confirmRecoveryCode({ username, secret: typed });
    } catch (failure) {
      setError(
        demoErrorMessage(failure, content) ?? content('demo.codeNotSaved'),
      );
      return;
    }
    if (onConfirmed) {
      await onConfirmed();
      return;
    }
    router.replace({ pathname: '/auth/login', params: { username } });
  };

  const frame = framed
    ? [
        styles.gateCard,
        {
          backgroundColor: colors.background.card,
          borderColor: colors.border.default,
        },
      ]
    : styles.group;

  return (
    <View style={frame}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {content('demo.codeTitle')}
      </Text>
      {confirming ? (
        <FormField
          label={content('demo.codeRetype')}
          value={typed}
          onChangeText={(text) => {
            setTyped(text);
            setError(undefined);
          }}
          error={error}
          autoCapitalize="none"
          autoCorrect={false}
          autoFocus
          onSubmitEditing={() => void proceed()}
        />
      ) : (
        <View
          style={[
            styles.codeBox,
            {
              borderColor: colors.primary[500],
              backgroundColor: withAlpha(colors.primary[500], 'subtle'),
            },
          ]}
        >
          <Text
            style={[styles.code, { color: colors.primary[500] }]}
            // The web cannot shrink text to fit, so one line there would cut the code off.
            numberOfLines={Platform.OS === 'web' ? undefined : 1}
            adjustsFontSizeToFit
          >
            {code}
          </Text>
        </View>
      )}
      <Text style={[styles.text, { color: colors.text.secondary }]}>
        {content('demo.codeBody')}
      </Text>
      <Interactive
        style={[
          styles.button,
          {
            borderColor: colors.primary[500],
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          },
        ]}
        hoverStyle={{ backgroundColor: withAlpha(colors.primary[500], 'soft') }}
        onPress={() => void proceed()}
      >
        <Text style={[styles.buttonText, { color: colors.primary[500] }]}>
          {content(confirming ? 'demo.codeConfirm' : 'demo.codeSaved')}
        </Text>
      </Interactive>
      {confirming ? (
        <Interactive onPress={() => setConfirming(false)}>
          <Text style={[styles.text, { color: colors.primary[500] }]}>
            {content('demo.codeShowAgain')}
          </Text>
        </Interactive>
      ) : null}
    </View>
  );
}

export default RecoveryCodeGate;

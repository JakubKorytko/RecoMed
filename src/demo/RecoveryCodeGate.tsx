import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
import { useAppRouter } from '@navigation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { RecoveryCodeGateProps } from './types';

/** Shows a new recovery code in place of its children, then leads to the login screen. */
function RecoveryCodeGate({
  code,
  username,
  framed = false,
  children,
}: RecoveryCodeGateProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();

  if (!code) return children;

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
      <View
        style={[
          styles.codeBox,
          {
            borderColor: colors.primary[500],
            backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          },
        ]}
      >
        <Text selectable style={[styles.code, { color: colors.primary[500] }]}>
          {code}
        </Text>
      </View>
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
        onPress={() => {
          router.replace({
            pathname: '/auth/login',
            params: { username },
          });
        }}
      >
        <Text style={[styles.buttonText, { color: colors.primary[500] }]}>
          {content('demo.codeSaved')}
        </Text>
      </Interactive>
    </View>
  );
}

export default RecoveryCodeGate;

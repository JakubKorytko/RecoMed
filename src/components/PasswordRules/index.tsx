import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Typography from '@src/theme/typography';
import { checkPassword } from '#app/Auth/validation';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';

const styles = StyleSheet.create({
  list: { gap: 2, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { ...Typography.body.sm },
});

const RULES = ['length', 'upper', 'lower', 'digit', 'special'] as const;

/** Shows which password rules the typed value already meets. */
function PasswordRules({ password }: { password: string }) {
  const { contentGroup } = useContent();
  const { colors } = useTheme();
  const labels = contentGroup('login.passwordRules');
  const met = checkPassword(password);

  return (
    <View style={styles.list}>
      {RULES.map((rule) => {
        const color = met[rule] ? colors.success : colors.text.tertiary;
        return (
          <View key={rule} style={styles.row}>
            <Ionicons
              name={met[rule] ? 'checkmark' : 'close'}
              size={14}
              color={color}
            />
            <Text style={[styles.label, { color }]}>{labels[rule]}</Text>
          </View>
        );
      })}
    </View>
  );
}

export default PasswordRules;

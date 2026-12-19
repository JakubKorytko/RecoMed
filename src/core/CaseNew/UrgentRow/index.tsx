import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Switch from '@components/Switch';
import { useTheme } from '@src/context/ThemeContext';
import { useCaseNew } from '#app/CaseNew/Context';
import styles from './styles';

function UrgentRow() {
  const { colors } = useTheme();
  const { labels, state, actions } = useCaseNew();
  const tint = state.isUrgent ? colors.error : colors.text.tertiary;

  return (
    <View style={[styles.row, { borderColor: colors.border.default }]}>
      <Ionicons name="warning-outline" size={20} color={tint} />
      <View style={styles.textBlock}>
        <Text style={[styles.title, { color: tint }]}>
          {labels.urgentTitle}
        </Text>
        <Text style={[styles.message, { color: colors.text.secondary }]}>
          {labels.urgentMessage}
        </Text>
      </View>
      <Switch
        value={state.isUrgent}
        onValueChange={actions.setIsUrgent}
        trackColor={{ false: colors.neutral[400], true: colors.error }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

export default UrgentRow;

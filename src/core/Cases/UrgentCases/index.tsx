import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { APITypes } from '@api';

function UrgentCases({
  onPress,
  cases,
}: {
  onPress: () => void;
  cases: APITypes.Cases.MedicalCase[];
}) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  const urgentCases = cases.filter((c) => c.isUrgent);

  if (urgentCases.length === 0) return null;

  return (
    <TouchableOpacity
      style={[
        styles.urgentBanner,
        isWide ? styles.urgentBannerWide : null,
        {
          backgroundColor: colors.error + '15',
          borderColor: colors.error + '30',
        },
      ]}
      onPress={onPress}
    >
      <View
        style={[
          styles.urgentIconContainer,
          { backgroundColor: colors.error + '20' },
        ]}
      >
        <Ionicons name="warning" size={20} color={colors.error} />
      </View>
      <View style={styles.urgentContent}>
        <Text style={[styles.urgentTitle, { color: colors.error }]}>
          {content('cases.urgent.urgentCase', urgentCases.length)}
        </Text>
        <Text style={[styles.urgentSubtitle, { color: colors.text.secondary }]}>
          {content('cases.urgent.tapToView')}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.error} />
    </TouchableOpacity>
  );
}

export default UrgentCases;

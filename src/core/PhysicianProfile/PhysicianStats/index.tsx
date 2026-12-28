import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useContent } from '@src/context/ContentContext';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import styles from './styles';
import type { PhysicianStatsProps } from './types';

function PhysicianStats({ stats }: PhysicianStatsProps) {
  const { colors } = useTheme();
  const { content } = useContent();
  const { isWide } = useResponsiveLayout();

  return (
    <View
      style={[
        styles.statsContainer,
        isWide ? styles.statsContainerWide : null,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <View style={styles.statItem}>
        <Text style={[styles.statValue, { color: colors.text.primary }]}>
          {stats.casesContributed}
        </Text>
        <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
          {content('physician.casesInvolved')}
        </Text>
      </View>
      <View
        style={[styles.statDivider, { backgroundColor: colors.border.default }]}
      />
      <View style={styles.statItem}>
        <Text style={[styles.statValue, { color: colors.text.primary }]}>
          {stats.discussionsStarted}
        </Text>
        <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
          {content('physician.discussions')}
        </Text>
      </View>
      <>
        <View
          style={[
            styles.statDivider,
            { backgroundColor: colors.border.default },
          ]}
        />
        <View style={styles.statItem}>
          <View style={styles.reputationRow}>
            <Ionicons name="star" size={14} color={colors.warning} />
            <Text style={[styles.statValue, { color: colors.text.primary }]}>
              {stats.reputation.toLocaleString()}
            </Text>
          </View>
          <Text style={[styles.statLabel, { color: colors.text.tertiary }]}>
            {content('physician.reputation')}
          </Text>
        </View>
      </>
    </View>
  );
}

export default PhysicianStats;
